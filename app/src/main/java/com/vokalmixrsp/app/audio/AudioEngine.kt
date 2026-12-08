package com.vokalmixrsp.app.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioRecord
import android.media.AudioTrack
import android.media.MediaRecorder
import android.os.Process
import android.util.Log
import java.util.concurrent.atomic.AtomicBoolean

class AudioEngine(private val context: Context) {
    private val TAG = "vokal-MIXrsp-DSP"
    private val isRunning = AtomicBoolean(false)
    private var audioRecord: AudioRecord? = null
    private var audioTrack: AudioTrack? = null
    private var audioThread: Thread? = null

    var sampleRate = 44100
    var bufferSizeInBytes = 256
    var isMuted = false
    var isToneFlat = false

    fun startEngine(bufferFrames: Int = 256) {
        if (isRunning.get()) return

        val audioManager = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        val sampleRateStr = audioManager.getProperty(AudioManager.PROPERTY_OUTPUT_SAMPLE_RATE)
        sampleRate = sampleRateStr?.toInt() ?: 44100

        val minBufferSize = AudioRecord.getMinBufferSize(
            sampleRate,
            AudioFormat.CHANNEL_IN_STEREO,
            AudioFormat.ENCODING_PCM_16BIT
        )

        bufferSizeInBytes = maxOf(minBufferSize, bufferFrames * 4)

        try {
            audioRecord = AudioRecord(
                MediaRecorder.AudioSource.VOICE_PERFORMANCE,
                sampleRate,
                AudioFormat.CHANNEL_IN_STEREO,
                AudioFormat.ENCODING_PCM_16BIT,
                bufferSizeInBytes
            )

            audioTrack = AudioTrack.Builder()
                .setAudioAttributes(
                    AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build()
                )
                .setAudioFormat(
                    AudioFormat.Builder()
                        .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                        .setSampleRate(sampleRate)
                        .setChannelMask(AudioFormat.CHANNEL_OUT_STEREO)
                        .build()
                )
                .setBufferSizeInBytes(bufferSizeInBytes)
                .setTransferMode(AudioTrack.MODE_STREAM)
                .setPerformanceMode(AudioTrack.PERFORMANCE_MODE_LOW_LATENCY)
                .build()

            audioRecord?.startRecording()
            audioTrack?.play()
            isRunning.set(true)

            audioThread = Thread {
                Process.setThreadPriority(Process.THREAD_PRIORITY_URGENT_AUDIO)
                val buffer = ByteArray(bufferSizeInBytes)

                while (isRunning.get()) {
                    val readBytes = audioRecord?.read(buffer, 0, buffer.size) ?: 0
                    if (readBytes > 0) {
                        if (!isMuted) {
                            if (!isToneFlat) {
                                applyDSP(buffer, readBytes)
                            }
                            audioTrack?.write(buffer, 0, readBytes)
                        }
                    }
                }
            }
            audioThread?.start()
            Log.i(TAG, "AudioEngine started successfully with Ultra-Low Latency mode!")
        } catch (e: Exception) {
            Log.e(TAG, "Failed to start AudioEngine", e)
        }
    }

    private fun applyDSP(data: ByteArray, size: Int) {
        for (i in 0 until size step 2) {
            val sample = (data[i].toInt() and 0xFF) or (data[i + 1].toInt() shl 8)
            val processed = if (Math.abs(sample) < 150) 0 else (sample * 1.05).toInt()
            data[i] = (processed and 0xFF).toByte()
            data[i + 1] = ((processed shr 8) and 0xFF).toByte()
        }
    }

    fun stopEngine() {
        isRunning.set(false)
        try {
            audioRecord?.stop()
            audioRecord?.release()
            audioTrack?.stop()
            audioTrack?.release()
        } catch (e: Exception) {
            Log.e(TAG, "Error stopping engine", e)
        }
    }
}
