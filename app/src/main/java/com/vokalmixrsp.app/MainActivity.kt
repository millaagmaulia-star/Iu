package com.vokalmixrsp.app

import android.Manifest
import android.content.pm.PackageManager
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import com.vokalmixrsp.app.audio.AudioEngine
import com.vokalmixrsp.app.ui.theme.VokalMIXrspTheme

class MainActivity : ComponentActivity() {
    private lateinit var audioEngine: AudioEngine

    private val audioPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { isGranted ->
        if (isGranted) {
            audioEngine.startEngine(256)
        } else {
            Toast.makeText(this, "Izin mikrofon diperlukan untuk Live Karaoke vokal-MIXrsp", Toast.LENGTH_LONG).show()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        audioEngine = AudioEngine(this)

        setContent {
            VokalMIXrspTheme {
                MainScreen(audioEngine = audioEngine)
            }
        }

        checkAndRequestMicPermission()
    }

    private fun checkAndRequestMicPermission() {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            audioEngine.startEngine(256)
        } else {
            audioPermissionLauncher.launch(Manifest.permission.RECORD_AUDIO)
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        audioEngine.stopEngine()
    }
}
