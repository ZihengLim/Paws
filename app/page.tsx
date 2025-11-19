'use client';

import { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import Image from 'next/image';

interface Cat {
  id: string;
  imageUrl: string;
}

export default function Home() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedCats, setLikedCats] = useState<Cat[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [showGuide, setShowGuide] = useState(true);

  useEffect(() => {
    const catArray: Cat[] = [];
    for (let i = 0; i < 20; i++) {
      catArray.push({
        id: `cat-${i}-${Date.now()}`,
        imageUrl: `https://cataas.com/cat?random=${Math.random()}`
      });
    }
    setCats(catArray);
    setIsLoading(false);
  }, []);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (showGuide) setShowGuide(false);
    setSwipeDirection(direction);
    
    if (direction === 'right') {
      setLikedCats([...likedCats, cats[currentIndex]]);
    }
    
    setTimeout(() => {
      setSwipeDirection(null);
      if (currentIndex >= cats.length - 1) {
        setShowResults(true);
      } else {
        setCurrentIndex(currentIndex + 1);
      }
    }, 300);
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => handleSwipe('left'),
    onSwipedRight: () => handleSwipe('right'),
    trackMouse: true,
    preventScrollOnSwipe: true,
    touchEventOptions: { passive: false },
  });

  const currentCat = cats[currentIndex];

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🐱</div>
          <p className="text-xl text-gray-600">Loading cats...</p>
        </div>
      </div>
    );
  }

  {/* Results */}
  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 pb-8">
        <div className="max-w-2xl mx-auto pt-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Results! 🎉</h1>
            <p className="text-xl text-gray-600">
              You liked <span className="font-bold text-purple-600">{likedCats.length}</span> out of {cats.length} cats
            </p>
          </div>

          {likedCats.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {likedCats.map((cat) => (
                <div key={cat.id} className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
                  <Image src={cat.imageUrl} alt="Liked cat" fill className="object-cover" unoptimized />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-6xl mb-4">😿</p>
              <p className="text-lg text-gray-600">You didn&apos;t like any cats!</p>
            </div>
          )}

          <div className="text-center">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setLikedCats([]);
                setShowResults(false);
                setShowGuide(true);
              }}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

 
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex flex-col relative">
      {/* Guide Info */}
      {showGuide && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-sm mx-4 shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">How to Play 🐾</h2>
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Swipe Left</p>
                  <p className="text-sm text-gray-600">Not interested</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Swipe Right</p>
                  <p className="text-sm text-gray-600">Like it!</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowGuide(false)}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-full font-semibold hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              Got it!
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="p-6 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Cat Swiper 🐱</h1>
        <p className="text-gray-600">
          {currentIndex + 1} / {cats.length}
        </p>
      </div>

      {/* Card Stack */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md aspect-[3/4]">
          {currentIndex < cats.length - 1 && (
            <div key={`next-${currentIndex + 1}`} className="absolute inset-0 scale-95 opacity-50">
              <div className="w-full h-full bg-white rounded-3xl shadow-xl overflow-hidden">
                <Image src={cats[currentIndex + 1].imageUrl} alt="Next cat" fill className="object-cover" unoptimized />
              </div>
            </div>
          )}
          <div
            key={currentIndex}
            {...swipeHandlers}
            className={`absolute inset-0 cursor-grab active:cursor-grabbing transition-all duration-300 ${
              swipeDirection === 'left' ? '-translate-x-full -rotate-12 opacity-0' : 
              swipeDirection === 'right' ? 'translate-x-full rotate-12 opacity-0' : ''
            }`}
          >
            <div className="w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden relative select-none">
              <Image src={currentCat.imageUrl} alt="Cat" fill className="object-cover pointer-events-none" unoptimized priority draggable={false} />
              
              {swipeDirection === 'right' && (
                <div className="absolute top-8 right-8 bg-green-500 text-white px-6 py-3 rounded-full text-2xl font-bold rotate-12 shadow-lg">
                  LIKE
                </div>
              )}
              {swipeDirection === 'left' && (
                <div className="absolute top-8 left-8 bg-red-500 text-white px-6 py-3 rounded-full text-2xl font-bold -rotate-12 shadow-lg">
                  NOPE
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="p-6 flex justify-center gap-6 pb-8">
        <button
          onClick={() => handleSwipe('left')}
          className="bg-red-100 text-red-500 p-6 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          aria-label="Dislike"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <button
          onClick={() => handleSwipe('right')}
          className="bg-green-100 text-green-500 p-6 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          aria-label="Like"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
