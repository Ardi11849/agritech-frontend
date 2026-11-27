import React from 'react';
import * as LuIcons from 'react-icons/lu';
import * as FaIcons from 'react-icons/fa';
import * as Fa6Icons from 'react-icons/fa6';
import * as GoIcons from 'react-icons/go';
import * as PiIcons from 'react-icons/pi';
import * as RiIcons from 'react-icons/ri';

/**
 * Merender React Element ikon dari string nama ikon secara aman (React 19 compliant).
 * Mendukung icon set: Lucide (Lu), FontAwesome 5 & 6 (Fa/Fa6), Octicons (Go), Phosphor (Pi), Remix (Ri).
 */
export const renderIconElement = (
  iconName: string,
  className = 'w-5 h-5 text-emerald-400'
): React.ReactNode => {
  if (!iconName) return <FaIcons.FaCircle className="w-3.5 h-3.5 text-slate-500" />;
  const cleanName = iconName.trim().replace(/\s+/g, '');

  const Comp =
    (cleanName.startsWith('Lu') && (LuIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName]) ||
    (cleanName.startsWith('Fa') && (FaIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName]) ||
    (cleanName.startsWith('Fa') && (Fa6Icons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName]) ||
    (cleanName.startsWith('Go') && (GoIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName]) ||
    (cleanName.startsWith('Pi') && (PiIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName]) ||
    (cleanName.startsWith('Ri') && (RiIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName]) ||
    (LuIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName] ||
    (FaIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName] ||
    (Fa6Icons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName] ||
    (GoIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName] ||
    (PiIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName] ||
    (RiIcons as Record<string, React.ComponentType<{ className?: string }>>)[cleanName];

  if (Comp) {
    return React.createElement(Comp, { className });
  }

  return <FaIcons.FaCircle className="w-3.5 h-3.5 text-slate-500" />;
};

/**
 * Memeriksa apakah string nama ikon terdaftar dan valid di library ikon yang didukung.
 */
export const hasValidIcon = (iconName: string): boolean => {
  if (!iconName) return false;
  const cleanName = iconName.trim().replace(/\s+/g, '');
  return Boolean(
    (LuIcons as Record<string, unknown>)[cleanName] ||
    (FaIcons as Record<string, unknown>)[cleanName] ||
    (Fa6Icons as Record<string, unknown>)[cleanName] ||
    (GoIcons as Record<string, unknown>)[cleanName] ||
    (PiIcons as Record<string, unknown>)[cleanName] ||
    (RiIcons as Record<string, unknown>)[cleanName]
  );
};
