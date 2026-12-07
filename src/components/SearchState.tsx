import React, { useState } from 'react';
import { Search, Play, Mic, VolumeX, Radio, Sparkles, TrendingUp, Music, Star } from 'lucide-react';
import { KaraokeSong } from '../types';
import { MOCK_KARAOKE_SONGS } from '../data/mockKaraoke';

interface SearchStateProps {
  onSelectSong: (song: KaraokeSong) => void;
  isOnAir: boolean;
  setIsOnAir: React.Dispatch<React.SetStateAction<boolean>>;
  isToneFlat: boolean;
  setIsToneFlat: React.Dispatch<React.SetStateAction<boolean>>;
  isMicMuted: boolean;
  setIsMicMuted: React.Dispatch<React.SetStateAction<boolean>>;
}

export const SearchState: React.FC<SearchStateProps> = ({
  onSelectSong,
  isOnAir,
  setIsOnAir,
  isToneFlat,
  setIsToneFlat,
  isMicMuted,
  setIsMicMuted,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const categories = ['Semua', 'Pop Indonesia', 'Akustik', 'Rock', 'Dangdut', 'Duet', 'Top Trending'];

  const filteredSongs = MOCK_KARAOKE_SONGS.filter(song => {
    const matchesQuery = song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         song.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesQuery;
  });

  return (
    <div className="flex flex-col h-full bg-[#0D0D0D] text-white p-4 max-w-5xl mx-auto pb-24">
      
      {/* Header Banner */}
      <div className="mb-4 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-mono">
          Cari Lagu Karaoke & Backing Track
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Pilih lagu favorit Anda dan mulai bernyanyi dengan efek vokal ultra-low latency & Noise Gate aktif.
        </p>
      </div>

      {/* Search Input Bar */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-amber-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari judul lagu, artis, atau versi karaoke..."
          className="w-full pl-12 pr-4 py-3 bg-[#1A1A1A] border border-[#D4AF37]/40 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 shadow-inner text-sm font-medium"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs text-zinc-400 hover:text-white"
          >
            Hapus
          </button>
        )}
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black border-amber-400 font-bold shadow-[0_0_10px_rgba(212,175,55,0.3)]'
                : 'bg-[#1A1A1A] text-zinc-300 border-[#D4AF37]/20 hover:border-amber-400/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search Results List (LazyColumn style, ~75-80% height) */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[60vh] scrollbar-thin scrollbar-thumb-amber-500/30">
        <div className="flex items-center justify-between text-xs text-zinc-400 px-1 font-mono">
          <span className="flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" /> Hasil Pencarian Karaoke ({filteredSongs.length})
          </span>
          <span className="text-amber-500">YouTube High Quality HD</span>
        </div>

        {filteredSongs.length === 0 ? (
          <div className="text-center py-16 bg-[#1A1A1A]/50 rounded-xl border border-dashed border-zinc-800">
            <Music className="w-12 h-12 text-zinc-600 mx-auto mb-3 animate-bounce" />
            <p className="text-sm text-zinc-300 font-medium">Lagu tidak ditemukan</p>
            <p className="text-xs text-zinc-500 mt-1">Coba kata kunci lain atau pilih dari rekomendasi populer.</p>
          </div>
        ) : (
          filteredSongs.map((song) => (
            <div
              key={song.id}
              onClick={() => onSelectSong(song)}
              className="group flex items-center justify-between bg-[#1A1A1A] hover:bg-[#222222] border border-[#D4AF37]/20 hover:border-amber-400/60 p-3 rounded-xl transition-all duration-200 cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]"
            >
              <div className="flex items-center gap-3.5">
                <div className="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-amber-500/30">
                  <img src={song.thumbnail} alt={song.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-5 h-5 text-amber-400 fill-amber-400" />
                  </div>
                  <span className="absolute bottom-1 right-1 bg-black/80 text-[9px] text-amber-300 px-1 rounded font-mono">
                    {song.duration}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors line-clamp-1">
                    {song.title}
                  </h4>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">{song.artist}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/20 font-mono">
                      Karaoke HD
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">{song.views}</span>
                  </div>
                </div>
              </div>

              <button className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black px-3.5 py-2 rounded-lg text-xs font-bold transition-all shadow-md">
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>Nyanyikan</span>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Mini Control Bar at Bottom of Search State */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0D0D0D]/95 border-t border-[#D4AF37]/30 backdrop-blur-md px-4 py-3 z-40">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOnAir(!isOnAir)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                isOnAir
                  ? 'bg-red-600 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)] animate-pulse'
                  : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>{isOnAir ? 'ON AIR' : 'OFF AIR'}</span>
            </button>

            <button
              onClick={() => setIsToneFlat(!isToneFlat)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
                isToneFlat
                  ? 'bg-amber-500 text-black border-amber-400 shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                  : 'bg-[#1A1A1A] text-amber-300 border-[#D4AF37]/30'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isToneFlat ? 'TONE FLAT (SPEAK)' : 'EFFECTS ON'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMicMuted(!isMicMuted)}
              className={`p-2 rounded-lg border transition-all ${
                isMicMuted 
                  ? 'bg-red-900/50 text-red-400 border-red-500/50' 
                  : 'bg-[#1A1A1A] text-amber-300 border-[#D4AF37]/30 hover:border-amber-400'
              }`}
              title={isMicMuted ? 'Unmute Mic' : 'Mute Mic'}
            >
              {isMicMuted ? <VolumeX className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <span className="text-xs text-zinc-400 font-mono hidden sm:inline">
              Pilih lagu di atas untuk masuk ke Mode Panggung
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};
