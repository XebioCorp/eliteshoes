'use client';

import React from 'react';

export const SkeletonCard: React.FC = () => (
  <div className="animate-pulse space-y-4">
    <div className="aspect-square bg-gray-200 dark:bg-white/10 rounded-3xl" />
    <div className="space-y-2 px-1">
      <div className="h-4 bg-gray-200 dark:bg-white/10 rounded w-3/4" />
      <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-1/2" />
      <div className="h-5 bg-gray-200 dark:bg-white/10 rounded w-1/3 mt-2" />
    </div>
  </div>
);
