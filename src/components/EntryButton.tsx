"use client";

import React from 'react';

interface EntryButtonProps {
  onClick: () => void;
}

const EntryButton = ({ onClick }: EntryButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="group relative px-8 py-4 bg-brand-accent-purple font-bold text-xl tracking-widest border-2 border-brand-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
    >
      ENTER SYSTEM
    </button>
  );
}

export default EntryButton;
