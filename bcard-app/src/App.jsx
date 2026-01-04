import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar, Tooltip } from 'recharts';

// Mock data
const mockUser = {
  firstName: 'Mohamad',
  lastName: 'AlGhabra',
  email: 'mghabra@ngt-tech.com',
  isAdmin: false
};

const mockCards = [
  {
    id: 'MG',
    name: 'MG',
    firstName: 'Mohamad',
    lastName: 'AlGhabra',
    email: 'mghabra@ngt-tech.com',
    phone: '+971557973289',
    whatsapp: '+971557973289',
    company: 'NGT TECHNOLOGY',
    jobTitle: 'CEO & Founder',
    department: 'Management',
    bio: 'CEO and founder of NGT TECHNOLOGY',
    location: '506, Apricot tower, Silicon oasis',
    website: 'https://ngt-tech.com',
    themeColor: '#E53935',
    profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
    companyLogo: null,
    shortcuts: {
      twitter: 'https://twitter.com/NGTT',
      facebook: 'https://facebook.com/ngttech',
      linkedin: 'https://linkedin.com/company/ngt',
      instagram: 'https://instagram.com/ngttech',
      youtube: 'https://youtube.com/@ngttech',
      amazon: 'https://amazon.com/ngt'
    },
    isActivated: true,
    views: 156,
    saves: 42,
    leads: [
      { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+971000000000', status: 'closed', extra: 'Met at tech conference' },
      { id: 2, name: 'Max Smith', email: 'max@example.com', phone: '+971111111111', status: 'in_progress', extra: 'Interested in partnership' }
    ]
  }
];

const analyticsData = [
  { name: 'Mon', views: 12 },
  { name: 'Tue', views: 19 },
  { name: 'Wed', views: 15 },
  { name: 'Thu', views: 25 },
  { name: 'Fri', views: 22 },
  { name: 'Sat', views: 30 },
  { name: 'Sun', views: 28 }
];

const leadsChartData = [
  { name: 'Open', value: 1, fill: '#E53935' },
  { name: 'In Progress', value: 1, fill: '#FF7043' },
  { name: 'Closed', value: 1, fill: '#43A047' }
];

// Icons as SVG components
const Icons = {
  Menu: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Back: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>,
  Close: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Cards: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
  Share: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16,6 12,2 8,6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>,
  QR: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="4" height="4"/></svg>,
  Leads: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  Analytics: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  Email: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Phone: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>,
  Location: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Globe: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
  User: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Settings: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  Logout: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Star: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>,
  Language: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
  Trash: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>,
  Eye: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  EyeOff: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
  Plus: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Download: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Message: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  Calendar: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  ChevronRight: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9,18 15,12 9,6"/></svg>,
  ChevronDown: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6,9 12,15 18,9"/></svg>,
  Save: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17,21 17,13 7,13 7,21"/><polyline points="7,3 7,8 15,8"/></svg>,
  Wifi: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-2.76 0-5 2.24-5 5h2c0-1.65 1.35-3 3-3s3 1.35 3 3h2c0-2.76-2.24-5-5-5zm0-4c-4.42 0-8 3.58-8 8h2c0-3.31 2.69-6 6-6s6 2.69 6 6h2c0-4.42-3.58-8-8-8z"/></svg>
};

// Social Icons
const SocialIcons = {
  twitter: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  facebook: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  linkedin: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  instagram: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
  youtube: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  whatsapp: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  amazon: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.118c.138-.045.26-.032.362.042.116.094.139.234.068.42-.12.315-.385.524-.794.626-2.78.72-5.56 1.08-8.398 1.08-4.536 0-8.627-1.127-12.268-3.378-.186-.128-.262-.308-.225-.54l.045-.152c.027-.07.058-.126.093-.17z"/><path d="M6.69 15.935c-.201.22-.4.434-.596.638-.195.206-.387.406-.58.602l-.132.135c-.07.072-.146.147-.225.225-.12.122-.238.24-.354.357-.116.115-.227.226-.333.333-.205.206-.407.407-.607.607-.196.196-.392.387-.582.571l-.06.058c-.025.024-.048.046-.07.07-.235.235-.422.423-.56.562-.07.07-.138.134-.203.192l-.15.14c-.18.168-.36.34-.543.517-.205.202-.405.4-.6.592l-.015.014c-.206.184-.395.354-.566.508l-.072.066c-.094.086-.173.156-.238.21l-.115.095c-.17.135-.355.265-.555.385a.43.43 0 01-.325.038c-.14-.032-.212-.14-.212-.324 0-.184.073-.376.22-.574.146-.2.34-.4.58-.602.074-.062.148-.127.225-.195.076-.07.153-.137.23-.2.154-.13.31-.257.47-.38.16-.125.325-.252.495-.38.17-.13.347-.26.53-.39.183-.132.363-.262.54-.39.178-.128.357-.26.538-.392.182-.134.362-.27.54-.408.154-.12.305-.233.45-.343.148-.11.29-.218.43-.32.14-.1.272-.193.397-.28.124-.084.247-.17.37-.252.13-.088.262-.175.395-.26.134-.087.267-.172.4-.255.2-.125.403-.25.61-.375.107-.065.217-.13.328-.196a.518.518 0 01.372-.048c.13.024.196.116.196.277 0 .16-.064.33-.194.512l-.024.035c-.016.025-.036.05-.06.078-.125.148-.26.298-.404.452z"/><path d="M13.836 14.778c-.058.147-.144.22-.26.22-.058 0-.12-.016-.184-.044a5.158 5.158 0 01-.644-.356 8.848 8.848 0 01-1.155-.89 10.14 10.14 0 01-1.03-1.018c-.312-.36-.58-.746-.8-1.158a6.18 6.18 0 01-.46-1.2 5.346 5.346 0 01-.16-1.308c0-.672.127-1.286.38-1.844a4.38 4.38 0 011.05-1.46c.448-.41.975-.72 1.582-.93a5.722 5.722 0 012-.316c.75 0 1.448.13 2.094.39.647.26 1.2.64 1.66 1.14.458.5.816 1.098 1.07 1.794.257.696.386 1.47.386 2.32 0 .54-.06 1.048-.18 1.524a5.85 5.85 0 01-.494 1.315c-.21.4-.454.765-.73 1.095-.277.33-.576.615-.898.855-.32.24-.66.43-1.015.57-.358.14-.722.21-1.092.21-.29 0-.556-.04-.8-.12-.244-.08-.458-.192-.644-.34-.185-.145-.334-.32-.45-.522-.115-.205-.173-.426-.173-.666 0-.2.032-.388.098-.566.065-.176.158-.346.278-.51.12-.162.266-.32.436-.47.173-.152.362-.298.57-.44.208-.14.43-.276.67-.406.24-.128.495-.252.764-.37.27-.117.55-.232.847-.344l.895-.338c.187-.07.34-.116.465-.138a.518.518 0 01.312.026c.082.04.123.106.123.2 0 .095-.035.22-.104.375l-.03.073c-.1.233-.208.463-.322.69-.114.228-.232.448-.353.66-.122.21-.246.413-.37.607-.125.193-.25.38-.376.557-.125.177-.248.345-.367.502-.12.157-.235.302-.345.436-.11.133-.214.257-.312.37-.098.115-.187.22-.267.312-.08.094-.15.174-.21.242-.06.068-.11.124-.148.168l-.062.072c-.025.03-.046.054-.064.07-.02.023-.046.047-.082.074-.036.028-.068.048-.096.058-.026.008-.05.012-.072.012-.052 0-.088-.035-.107-.107s-.028-.156-.028-.252c0-.213.02-.46.062-.74.04-.28.1-.58.18-.898.08-.318.18-.652.298-1.002.12-.35.254-.708.406-1.074.15-.366.316-.73.497-1.094.18-.363.375-.72.584-1.07.208-.35.427-.688.658-1.015.23-.326.472-.64.724-.94.25-.3.51-.582.776-.848.265-.267.538-.516.82-.746.282-.23.57-.44.866-.628a5.93 5.93 0 01.914-.48c.31-.132.62-.23.93-.294.31-.063.617-.095.92-.095.423 0 .79.068 1.1.204.31.136.57.32.78.55.21.232.366.498.47.8.103.3.154.614.154.94 0 .387-.065.762-.196 1.127-.13.365-.32.707-.57 1.027-.25.32-.55.617-.904.89-.35.273-.745.516-1.18.73-.434.214-.91.396-1.43.544a10.9 10.9 0 01-1.628.306 13.088 13.088 0 01-1.69.108c-.404 0-.782-.028-1.134-.082a6.308 6.308 0 01-.954-.21 4.172 4.172 0 01-.77-.31 2.79 2.79 0 01-.577-.378z"/></svg>
};

// Styles
const styles = {
  app: {
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
    color: '#1a1a2e'
  },
  container: {
    maxWidth: '430px',
    margin: '0 auto',
    minHeight: '100vh',
    background: '#ffffff',
    boxShadow: '0 0 60px rgba(0,0,0,0.1)',
    position: 'relative',
    overflow: 'hidden'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
    background: '#fff',
    borderBottom: '1px solid #f0f0f0',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    background: '#E53935',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: '800',
    fontSize: '18px'
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '300',
    letterSpacing: '-0.5px'
  },
  logoTextBold: {
    fontWeight: '600'
  },
  btn: {
    padding: '14px 28px',
    borderRadius: '50px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  btnPrimary: {
    background: '#E53935',
    color: '#fff'
  },
  btnOutline: {
    background: 'transparent',
    color: '#E53935',
    border: '2px solid #E53935'
  },
  btnFull: {
    width: '100%'
  },
  input: {
    width: '100%',
    padding: '16px 20px',
    borderRadius: '12px',
    border: '1.5px solid #e0e0e0',
    fontSize: '15px',
    transition: 'all 0.3s ease',
    outline: 'none',
    boxSizing: 'border-box'
  },
  inputLabel: {
    fontSize: '12px',
    color: '#666',
    marginBottom: '6px',
    display: 'block',
    fontWeight: '500'
  },
  card: {
    background: '#fff',
    borderRadius: '20px',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    marginBottom: '16px'
  },
  navBar: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '12px 0',
    background: '#fff',
    borderTop: '1px solid #f0f0f0',
    position: 'fixed',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    maxWidth: '430px',
    zIndex: 100
  },
  navItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    color: '#999',
    fontSize: '11px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    padding: '8px 16px',
    borderRadius: '12px'
  },
  navItemActive: {
    color: '#E53935'
  },
  drawer: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.5)',
    zIndex: 1000,
    display: 'flex'
  },
  drawerContent: {
    width: '80%',
    maxWidth: '320px',
    height: '100%',
    background: '#fff',
    padding: '24px',
    animation: 'slideIn 0.3s ease'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.5)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    boxSizing: 'border-box'
  },
  modalContent: {
    background: '#fff',
    borderRadius: '24px',
    padding: '32px',
    width: '100%',
    maxWidth: '380px',
    animation: 'fadeIn 0.3s ease'
  }
};

// Logo Component
const Logo = ({ size = 'default' }) => {
  const iconSize = size === 'large' ? '60px' : '40px';
  const fontSize = size === 'large' ? '36px' : '24px';
  
  return (
    <div style={styles.logo}>
      <div style={{...styles.logoIcon, width: iconSize, height: iconSize, fontSize: size === 'large' ? '24px' : '18px'}}>
        B
      </div>
      <span style={{...styles.logoText, fontSize}}>
        <span style={styles.logoTextBold}>C</span>ard
      </span>
    </div>
  );
};

// Navigation Bar Component
const NavBar = ({ active, setPage }) => {
  const items = [
    { id: 'cards', icon: Icons.Cards, label: 'Cards' },
    { id: 'share', icon: Icons.Share, label: 'Share' },
    { id: 'activate', icon: Icons.QR, label: 'Scan' },
    { id: 'leads', icon: Icons.Leads, label: 'Leads' },
    { id: 'analytics', icon: Icons.Analytics, label: 'Analytics' }
  ];

  return (
    <div style={styles.navBar}>
      {items.map(item => (
        <div
          key={item.id}
          style={{
            ...styles.navItem,
            ...(active === item.id ? styles.navItemActive : {})
          }}
          onClick={() => setPage(item.id)}
        >
          <item.icon />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};

// Drawer Component
const Drawer = ({ isOpen, onClose, user, setPage, onLogout }) => {
  if (!isOpen) return null;

  const menuItems = [
    { icon: Icons.Share, label: 'Share App', action: () => {} },
    { icon: Icons.Star, label: 'Rate Us', action: () => {} },
    { icon: Icons.User, label: 'Update Account', action: () => setPage('updateAccount') },
    { icon: Icons.Language, label: 'Language', action: () => {} },
    { icon: Icons.Trash, label: 'Delete My Account', action: () => {}, danger: true },
    { icon: Icons.Logout, label: 'Log Out', action: onLogout }
  ];

  return (
    <div style={styles.drawer} onClick={onClose}>
      <div style={styles.drawerContent} onClick={e => e.stopPropagation()}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
          <div style={{cursor: 'pointer'}} onClick={onClose}>
            <Icons.Back />
          </div>
        </div>
        
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <Logo size="large" />
          <h3 style={{marginTop: '20px', marginBottom: '4px', fontSize: '20px'}}>{user?.firstName} {user?.lastName}</h3>
          <p style={{color: '#666', fontSize: '14px'}}>{user?.email}</p>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
          {menuItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'background 0.3s ease',
                color: item.danger ? '#E53935' : '#333'
              }}
              onClick={() => { item.action(); onClose(); }}
              onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                <item.icon />
                <span style={{fontSize: '15px', fontWeight: '500'}}>{item.label}</span>
              </div>
              <Icons.ChevronRight />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Splash Screen
const SplashScreen = ({ setPage }) => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      background: 'linear-gradient(180deg, #fff 0%, #fafafa 100%)'
    }}>
      <div style={{
        animation: 'pulse 2s infinite',
        marginBottom: '60px'
      }}>
        <Logo size="large" />
        <p style={{
          textAlign: 'center',
          color: '#666',
          fontSize: '13px',
          marginTop: '8px',
          letterSpacing: '1px'
        }}>Digital Business Card</p>
      </div>

      <p style={{
        fontSize: '18px',
        fontStyle: 'italic',
        color: '#333',
        textAlign: 'center',
        marginBottom: '48px',
        lineHeight: '1.6'
      }}>
        "Create, share your business card in seconds"
      </p>

      <div style={{width: '100%', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '16px'}}>
        <button
          style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull}}
          onClick={() => setPage('login')}
        >
          Login
        </button>
        
        <p style={{textAlign: 'center', color: '#666', fontSize: '14px'}}>
          Don't have an account?{' '}
          <span
            style={{color: '#E53935', cursor: 'pointer', fontWeight: '600'}}
            onClick={() => setPage('register')}
          >
            Create account
          </span>
        </p>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '30px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#999',
        fontSize: '12px'
      }}>
        <span>Powered by</span>
        <span style={{fontWeight: '700', color: '#E53935'}}>NGT</span>
      </div>
    </div>
  );
};

// Login Screen
const LoginScreen = ({ setPage, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    onLogin({ ...mockUser, email });
  };

  return (
    <div style={{minHeight: '100vh', padding: '24px'}}>
      <div style={{marginBottom: '32px', cursor: 'pointer'}} onClick={() => setPage('splash')}>
        <Icons.Back />
      </div>

      <div style={{textAlign: 'center', marginBottom: '40px'}}>
        <Logo />
      </div>

      <h2 style={{fontSize: '24px', marginBottom: '8px'}}>Welcome Back, Login to your account</h2>
      <p style={{color: '#666', marginBottom: '32px', fontSize: '14px'}}>
        Don't Have an account?{' '}
        <span style={{color: '#E53935', cursor: 'pointer', fontWeight: '600'}} onClick={() => setPage('register')}>
          Create account
        </span>
      </p>

      <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
        <div>
          <label style={styles.inputLabel}>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            style={styles.input}
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label style={styles.inputLabel}>Password</label>
          <div style={{position: 'relative'}}>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              style={styles.input}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <div
              style={{position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#999'}}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Icons.EyeOff /> : <Icons.Eye />}
            </div>
          </div>
        </div>

        <p
          style={{color: '#E53935', fontSize: '14px', cursor: 'pointer', fontWeight: '500'}}
          onClick={() => setPage('forgotPassword')}
        >
          Forgot Your Password?
        </p>

        <button
          style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull, marginTop: '16px'}}
          onClick={handleLogin}
        >
          Login
        </button>
      </div>

      <p style={{textAlign: 'center', fontSize: '12px', color: '#999', marginTop: '32px'}}>
        By tapping continue, you agree to our{' '}
        <span style={{color: '#E53935'}}>Terms and Conditions, Privacy Policy</span>
      </p>
    </div>
  );
};

// Register Screen
const RegisterScreen = ({ setPage, onLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleRegister = () => {
    onLogin({ ...mockUser, ...formData });
  };

  return (
    <div style={{minHeight: '100vh', padding: '24px'}}>
      <div style={{marginBottom: '32px', cursor: 'pointer'}} onClick={() => setPage('splash')}>
        <Icons.Back />
      </div>

      <div style={{textAlign: 'center', marginBottom: '32px'}}>
        <Logo />
      </div>

      <h2 style={{fontSize: '24px', marginBottom: '32px'}}>Create your account</h2>

      <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
        <div>
          <label style={styles.inputLabel}>First name</label>
          <input
            type="text"
            placeholder="First name"
            style={styles.input}
            value={formData.firstName}
            onChange={e => setFormData({...formData, firstName: e.target.value})}
          />
        </div>

        <div>
          <label style={styles.inputLabel}>Last name</label>
          <input
            type="text"
            placeholder="Last name"
            style={styles.input}
            value={formData.lastName}
            onChange={e => setFormData({...formData, lastName: e.target.value})}
          />
        </div>

        <div>
          <label style={styles.inputLabel}>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            style={styles.input}
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div>
          <label style={styles.inputLabel}>Password</label>
          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={formData.password}
            onChange={e => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <div>
          <label style={styles.inputLabel}>Repeat Password</label>
          <input
            type="password"
            placeholder="Repeat Password"
            style={styles.input}
            value={formData.confirmPassword}
            onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
          />
        </div>

        <button
          style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull, marginTop: '16px'}}
          onClick={handleRegister}
        >
          Create Account
        </button>
      </div>

      <p style={{textAlign: 'center', fontSize: '12px', color: '#999', marginTop: '24px'}}>
        By tapping continue, you agree to our{' '}
        <span style={{color: '#E53935'}}>Terms and Conditions, Privacy Policy</span>
      </p>
    </div>
  );
};

// Forgot Password Screen
const ForgotPasswordScreen = ({ setPage }) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div style={{minHeight: '100vh', padding: '24px'}}>
      <div style={{marginBottom: '32px', cursor: 'pointer'}} onClick={() => setPage('login')}>
        <Icons.Back />
      </div>

      <h2 style={{fontSize: '24px', marginBottom: '8px'}}>Forgot Password</h2>
      <p style={{color: '#666', marginBottom: '32px', fontSize: '14px', lineHeight: '1.6'}}>
        We will send you an email with a link to reset your password, please enter the email associated with your account below.
      </p>

      {sent ? (
        <div style={{textAlign: 'center', padding: '40px 0'}}>
          <div style={{
            width: '80px',
            height: '80px',
            background: '#E8F5E9',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            color: '#43A047',
            fontSize: '40px'
          }}>✓</div>
          <h3 style={{marginBottom: '8px'}}>Email Sent!</h3>
          <p style={{color: '#666'}}>Check your inbox for the reset link</p>
        </div>
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
          <div>
            <label style={styles.inputLabel}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              style={styles.input}
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <button
            style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull}}
            onClick={() => setSent(true)}
          >
            Send email
          </button>
        </div>
      )}
    </div>
  );
};

// My Cards Screen
const MyCardsScreen = ({ cards, setPage, setSelectedCard, onOpenDrawer }) => {
  const hasCards = cards.length > 0;

  return (
    <div style={{paddingBottom: '100px'}}>
      <div style={styles.header}>
        <div style={{cursor: 'pointer'}} onClick={onOpenDrawer}>
          <Icons.Menu />
        </div>
        <h1 style={{fontSize: '18px', fontWeight: '600'}}>My Cards</h1>
        <div style={{width: '24px'}} />
      </div>

      <div style={{padding: '20px'}}>
        {hasCards ? (
          cards.map(card => (
            <div
              key={card.id}
              style={{
                ...styles.card,
                cursor: 'pointer',
                background: `linear-gradient(135deg, ${card.themeColor}22 0%, #fff 100%)`,
                border: `1px solid ${card.themeColor}33`
              }}
              onClick={() => { setSelectedCard(card); setPage('editCard'); }}
            >
              <div style={{display: 'flex', gap: '16px'}}>
                {card.profilePicture && (
                  <img
                    src={card.profilePicture}
                    alt={card.firstName}
                    style={{width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover'}}
                  />
                )}
                <div style={{flex: 1}}>
                  <h3 style={{fontSize: '18px', marginBottom: '4px'}}>{card.firstName} {card.lastName}</h3>
                  <p style={{color: card.themeColor, fontSize: '14px', fontWeight: '500', marginBottom: '8px'}}>
                    {card.jobTitle} @ {card.company}
                  </p>
                  <p style={{color: '#666', fontSize: '13px'}}>{card.bio}</p>
                </div>
              </div>

              <div style={{display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #eee'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '12px', color: '#666', fontSize: '14px'}}>
                  <Icons.Email /> {card.email}
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '12px', color: '#666', fontSize: '14px'}}>
                  <Icons.Phone /> {card.phone}
                </div>
                {card.website && (
                  <div style={{display: 'flex', alignItems: 'center', gap: '12px', color: '#666', fontSize: '14px'}}>
                    <Icons.Globe /> {card.website}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: '#f8f9fa',
            borderRadius: '24px'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              background: 'linear-gradient(135deg, #E5393522 0%, #E5393511 100%)',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              color: '#E53935'
            }}>
              <Icons.Cards />
            </div>
            <h3 style={{marginBottom: '8px', color: '#333'}}>No Cards Yet</h3>
            <p style={{color: '#666', marginBottom: '24px', fontSize: '14px'}}>
              Add your primary card to get started
            </p>
          </div>
        )}

        <button
          style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull, marginTop: '20px'}}
          onClick={() => setPage('activate')}
        >
          {hasCards ? 'Add another card' : 'Add your primary card'}
        </button>
      </div>
    </div>
  );
};

// Share Screen
const ShareScreen = ({ cards, onOpenDrawer }) => {
  const [selectedCard, setSelectedCard] = useState(cards[0] || null);

  return (
    <div style={{paddingBottom: '100px'}}>
      <div style={styles.header}>
        <div style={{cursor: 'pointer'}} onClick={onOpenDrawer}>
          <Icons.Menu />
        </div>
        <h1 style={{fontSize: '18px', fontWeight: '600'}}>Share</h1>
        <div style={{width: '24px'}} />
      </div>

      <div style={{padding: '20px'}}>
        {cards.length > 0 ? (
          <>
            <div style={{marginBottom: '24px'}}>
              <select
                style={{
                  ...styles.input,
                  background: '#f8f9fa',
                  cursor: 'pointer'
                }}
                value={selectedCard?.id || ''}
                onChange={e => setSelectedCard(cards.find(c => c.id === e.target.value))}
              >
                {cards.map(card => (
                  <option key={card.id} value={card.id}>{card.name || card.id}</option>
                ))}
              </select>
            </div>

            <div style={{
              ...styles.card,
              textAlign: 'center',
              padding: '32px'
            }}>
              <div style={{
                width: '200px',
                height: '200px',
                background: `linear-gradient(135deg, ${selectedCard?.themeColor || '#E53935'} 0%, ${selectedCard?.themeColor || '#E53935'}aa 100%)`,
                borderRadius: '24px',
                margin: '0 auto 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: '160px',
                  height: '160px',
                  background: '#fff',
                  borderRadius: '16px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(8, 1fr)',
                  gridTemplateRows: 'repeat(8, 1fr)',
                  gap: '2px',
                  padding: '8px'
                }}>
                  {Array(64).fill(0).map((_, i) => (
                    <div
                      key={i}
                      style={{
                        background: Math.random() > 0.5 ? selectedCard?.themeColor || '#E53935' : '#fff',
                        borderRadius: '2px'
                      }}
                    />
                  ))}
                </div>
                <div style={{
                  position: 'absolute',
                  width: '40px',
                  height: '40px',
                  background: '#fff',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    width: '30px',
                    height: '30px',
                    background: selectedCard?.themeColor || '#E53935',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: '14px'
                  }}>B</div>
                </div>
              </div>

              <p style={{color: '#666', fontSize: '14px', marginBottom: '24px'}}>
                Scan this QR code to view the card
              </p>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
              <button style={{...styles.btn, ...styles.btnOutline, ...styles.btnFull}}>
                <Icons.Share /> Share Profile link
              </button>
              <button style={{...styles.btn, ...styles.btnOutline, ...styles.btnFull}}>
                <Icons.Email /> Share Profile link via email
              </button>
              <button style={{...styles.btn, ...styles.btnOutline, ...styles.btnFull}}>
                <Icons.Message /> Share Profile link via Message
              </button>
            </div>
          </>
        ) : (
          <div style={{textAlign: 'center', padding: '60px 20px'}}>
            <div style={{
              width: '100px',
              height: '100px',
              background: '#FFEBEE',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px'
            }}>
              <span style={{fontSize: '40px'}}>📁</span>
            </div>
            <p style={{color: '#E53935', fontWeight: '600', fontSize: '16px'}}>NO DATA</p>
            <p style={{color: '#E53935', marginTop: '24px', cursor: 'pointer', fontWeight: '600'}}>
              Add primary card
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Activate Card Screen
const ActivateCardScreen = ({ onOpenDrawer, setPage }) => {
  const [showManual, setShowManual] = useState(false);
  const [cardId, setCardId] = useState('');

  return (
    <div style={{paddingBottom: '100px'}}>
      <div style={styles.header}>
        <div style={{cursor: 'pointer'}} onClick={onOpenDrawer}>
          <Icons.Menu />
        </div>
        <h1 style={{fontSize: '18px', fontWeight: '600'}}>Activate Card</h1>
        <div style={{width: '24px'}} />
      </div>

      <div style={{padding: '20px'}}>
        <div style={{
          ...styles.card,
          textAlign: 'center',
          padding: '40px 20px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #E53935 0%, #FF7043 100%)',
            color: '#fff',
            padding: '12px 24px',
            borderRadius: '8px',
            display: 'inline-block',
            marginBottom: '32px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Tap the QR to scan
          </div>

          <div style={{
            width: '200px',
            height: '200px',
            background: '#f8f9fa',
            borderRadius: '24px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: '3px dashed #ddd',
            transition: 'all 0.3s ease'
          }}
          onClick={() => setPage('addCard')}
          onMouseEnter={e => e.currentTarget.style.borderColor = '#E53935'}
          onMouseLeave={e => e.currentTarget.style.borderColor = '#ddd'}
          >
            <div style={{textAlign: 'center', color: '#999'}}>
              <Icons.QR />
              <p style={{marginTop: '8px', fontSize: '14px'}}>Click to scan</p>
            </div>
          </div>
        </div>

        <button
          style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull}}
          onClick={() => setShowManual(true)}
        >
          Activate Card Manually
        </button>
      </div>

      {showManual && (
        <div style={styles.modal} onClick={() => setShowManual(false)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
              <h3 style={{fontSize: '18px'}}>Activate Card Manually</h3>
              <div style={{cursor: 'pointer'}} onClick={() => setShowManual(false)}>
                <Icons.Close />
              </div>
            </div>

            <p style={{color: '#666', marginBottom: '20px', fontSize: '14px'}}>Please enter Card ID</p>

            <input
              type="text"
              placeholder="Card ID"
              style={{...styles.input, marginBottom: '20px', border: '2px solid #E53935'}}
              value={cardId}
              onChange={e => setCardId(e.target.value)}
            />

            <button
              style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull}}
              onClick={() => { setShowManual(false); setPage('addCard'); }}
            >
              Activate
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Leads Screen
const LeadsScreen = ({ cards, onOpenDrawer }) => {
  const [selectedCard, setSelectedCard] = useState(cards[0] || null);
  const [showNewLead, setShowNewLead] = useState(false);

  const openLeads = selectedCard?.leads?.filter(l => l.status === 'open').length || 0;
  const inProgressLeads = selectedCard?.leads?.filter(l => l.status === 'in_progress').length || 0;
  const closedLeads = selectedCard?.leads?.filter(l => l.status === 'closed').length || 0;

  return (
    <div style={{paddingBottom: '100px'}}>
      <div style={styles.header}>
        <div style={{cursor: 'pointer'}} onClick={onOpenDrawer}>
          <Icons.Menu />
        </div>
        <h1 style={{fontSize: '18px', fontWeight: '600'}}>My Leads</h1>
        <div style={{width: '24px'}} />
      </div>

      <div style={{padding: '20px'}}>
        <select
          style={{...styles.input, marginBottom: '20px', background: '#f8f9fa'}}
          value={selectedCard?.id || ''}
          onChange={e => setSelectedCard(cards.find(c => c.id === e.target.value))}
        >
          <option value="">Choose Your Card</option>
          {cards.map(card => (
            <option key={card.id} value={card.id}>{card.name || card.id}</option>
          ))}
        </select>

        <div style={{display: 'flex', gap: '12px', marginBottom: '20px'}}>
          {[
            { label: 'Open Leads', count: openLeads, color: '#E53935' },
            { label: 'In Progress', count: inProgressLeads, color: '#FF7043' },
            { label: 'Closed', count: closedLeads, color: '#43A047' }
          ].map((item, idx) => (
            <div key={idx} style={{
              flex: 1,
              background: `${item.color}11`,
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'center'
            }}>
              <p style={{fontSize: '24px', fontWeight: '700', color: item.color}}>{item.count}</p>
              <p style={{fontSize: '11px', color: '#666', marginTop: '4px'}}>{item.label}</p>
            </div>
          ))}
        </div>

        <button
          style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull, marginBottom: '24px'}}
          onClick={() => setShowNewLead(true)}
        >
          Create New Lead
        </button>

        {selectedCard && selectedCard.leads && (
          <>
            <div style={{height: '200px', marginBottom: '24px'}}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadsChartData}>
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div style={{display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '12px'}}>
                {leadsChartData.map((item, idx) => (
                  <div key={idx} style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px'}}>
                    <div style={{width: '10px', height: '10px', background: item.fill, borderRadius: '2px'}} />
                    <span style={{color: '#666'}}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
              {selectedCard.leads.map(lead => (
                <div key={lead.id} style={{
                  ...styles.card,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <h4 style={{marginBottom: '4px'}}>{lead.name}</h4>
                    <p style={{color: '#666', fontSize: '13px'}}>{lead.email}</p>
                    <p style={{color: '#999', fontSize: '12px'}}>{lead.phone}</p>
                  </div>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    background: lead.status === 'closed' ? '#E8F5E9' : lead.status === 'in_progress' ? '#FFF3E0' : '#FFEBEE',
                    color: lead.status === 'closed' ? '#43A047' : lead.status === 'in_progress' ? '#FF7043' : '#E53935'
                  }}>
                    {lead.status === 'closed' ? 'Closed Lead' : lead.status === 'in_progress' ? 'In Progress' : 'Open'}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {showNewLead && (
        <div style={styles.modal} onClick={() => setShowNewLead(false)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
              <h3 style={{fontSize: '18px'}}>New Lead</h3>
              <div style={{cursor: 'pointer'}} onClick={() => setShowNewLead(false)}>
                <Icons.Close />
              </div>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
              <input type="text" placeholder="Full Name" style={styles.input} />
              <input type="email" placeholder="Email" style={styles.input} />
              <input type="tel" placeholder="Phone Number" style={styles.input} />
              <select style={styles.input}>
                <option>Select Lead Status</option>
                <option>Open</option>
                <option>In Progress</option>
                <option>Closed</option>
              </select>
              <textarea placeholder="Additional Information" style={{...styles.input, minHeight: '80px', resize: 'none'}} />
              <button style={{...styles.btn, ...styles.btnPrimary, ...styles.btnFull}}>
                Create New Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Analytics Screen
const AnalyticsScreen = ({ cards, onOpenDrawer }) => {
  const [selectedCard, setSelectedCard] = useState(cards[0] || null);

  const shortcuts = selectedCard?.shortcuts ? Object.keys(selectedCard.shortcuts) : [];

  return (
    <div style={{paddingBottom: '100px'}}>
      <div style={styles.header}>
        <div style={{cursor: 'pointer'}} onClick={onOpenDrawer}>
          <Icons.Menu />
        </div>
        <h1 style={{fontSize: '18px', fontWeight: '600'}}>My Analytics</h1>
        <div style={{width: '24px'}} />
      </div>

      <div style={{padding: '20px'}}>
        <select
          style={{...styles.input, marginBottom: '20px', background: '#f8f9fa'}}
          value={selectedCard?.id || ''}
          onChange={e => setSelectedCard(cards.find(c => c.id === e.target.value))}
        >
          <option value="">Choose Your Card</option>
          {cards.map(card => (
            <option key={card.id} value={card.id}>{card.name || card.id}</option>
          ))}
        </select>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px'
        }}>
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 16px',
            background: '#f8f9fa',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            fontSize: '14px',
            color: '#666'
          }}>
            <Icons.Calendar /> Filter by Date
          </button>
        </div>

        {selectedCard && (
          <>
            <div style={{...styles.card, padding: '24px'}}>
              <p style={{color: '#666', fontSize: '13px', marginBottom: '16px'}}>Card Views</p>
              <div style={{height: '150px'}}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analyticsData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                    <YAxis hide />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="views"
                      stroke={selectedCard.themeColor}
                      strokeWidth={3}
                      dot={false}
                      fill={`${selectedCard.themeColor}22`}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={{display: 'flex', gap: '12px', marginBottom: '24px'}}>
              <div style={{
                flex: 1,
                ...styles.card,
                textAlign: 'center'
              }}>
                <Icons.Eye />
                <p style={{fontSize: '24px', fontWeight: '700', marginTop: '8px'}}>{selectedCard.views}</p>
                <p style={{fontSize: '12px', color: '#666'}}>Card Views</p>
              </div>
              <div style={{
                flex: 1,
                ...styles.card,
                textAlign: 'center'
              }}>
                <Icons.Download />
                <p style={{fontSize: '24px', fontWeight: '700', marginTop: '8px'}}>{selectedCard.saves}</p>
                <p style={{fontSize: '12px', color: '#666'}}>Save</p>
              </div>
            </div>

            <div style={{...styles.card}}>
              <p style={{color: '#E53935', fontWeight: '600', marginBottom: '16px'}}>Shortcut views</p>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px'}}>
                {shortcuts.map((shortcut, idx) => (
                  <div key={idx} style={{textAlign: 'center'}}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: '#FFEBEE',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 8px',
                      color: '#E53935'
                    }}>
                      {SocialIcons[shortcut] ? React.createElement(SocialIcons[shortcut]) : <Icons.Globe />}
                    </div>
                    <p style={{fontSize: '12px', color: '#666'}}>{Math.floor(Math.random() * 50 + 10)}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Add/Edit Card Screen
const EditCardScreen = ({ card, setPage, onSave }) => {
  const [activeTab, setActiveTab] = useState('info');
  const [formData, setFormData] = useState(card || {
    name: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    department: '',
    location: '',
    bio: '',
    themeColor: '#E53935',
    shortcuts: {}
  });

  const shortcutCategories = {
    'Most popular': ['instagram', 'facebook', 'whatsapp', 'website'],
    'Contact Info': ['wechat', 'whatsapp'],
    'Business Info': ['email', 'phone', 'website', 'whatsapp_business'],
    'Social': ['twitter', 'facebook', 'instagram', 'snapchat', 'linkedin', 'tiktok', 'youtube']
  };

  return (
    <div style={{paddingBottom: '40px'}}>
      <div style={styles.header}>
        <div style={{cursor: 'pointer'}} onClick={() => setPage('cards')}>
          <Icons.Back />
        </div>
        <h1 style={{fontSize: '18px', fontWeight: '600'}}>{card ? 'Edit Card' : 'Add Card'}</h1>
        <span
          style={{color: '#E53935', fontWeight: '600', cursor: 'pointer'}}
          onClick={() => { onSave(formData); setPage('cards'); }}
        >
          {card ? 'Update' : 'Save'}
        </span>
      </div>

      {card && (
        <div style={{padding: '12px 20px', display: 'flex', gap: '12px'}}>
          <button style={{...styles.btn, ...styles.btnOutline, flex: 1, padding: '10px'}}>
            Delete Card
          </button>
          <button style={{...styles.btn, ...styles.btnOutline, flex: 1, padding: '10px'}}>
            {card.isActivated ? 'Deactivate' : 'Activate'}
          </button>
        </div>
      )}

      {card && (
        <div style={{padding: '0 20px'}}>
          <button
            style={{
              width: '100%',
              padding: '14px',
              background: '#FFF3E0',
              border: 'none',
              borderRadius: '12px',
              color: '#E53935',
              fontWeight: '600',
              cursor: 'pointer',
              marginBottom: '16px'
            }}
            onClick={() => setPage('preview')}
          >
            Preview card
          </button>
          <button
            style={{
              width: '100%',
              padding: '14px',
              background: '#f8f9fa',
              border: 'none',
              borderRadius: '12px',
              color: '#333',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Copy Details From Existing Card
          </button>
        </div>
      )}

      <div style={{display: 'flex', margin: '20px', borderRadius: '12px', overflow: 'hidden', background: '#f0f0f0'}}>
        <button
          style={{
            flex: 1,
            padding: '14px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            background: activeTab === 'info' ? '#E53935' : 'transparent',
            color: activeTab === 'info' ? '#fff' : '#666',
            transition: 'all 0.3s ease'
          }}
          onClick={() => setActiveTab('info')}
        >
          Information
        </button>
        <button
          style={{
            flex: 1,
            padding: '14px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            background: activeTab === 'shortcuts' ? '#E53935' : 'transparent',
            color: activeTab === 'shortcuts' ? '#fff' : '#666',
            transition: 'all 0.3s ease'
          }}
          onClick={() => setActiveTab('shortcuts')}
        >
          Shortcuts
        </button>
      </div>

      <div style={{padding: '0 20px'}}>
        {activeTab === 'info' ? (
          <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
            <div>
              <label style={styles.inputLabel}>Card name *</label>
              <input
                type="text"
                placeholder="Card name"
                style={styles.input}
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label style={styles.inputLabel}>First name *</label>
              <input
                type="text"
                placeholder="First name"
                style={styles.input}
                value={formData.firstName}
                onChange={e => setFormData({...formData, firstName: e.target.value})}
              />
            </div>
            <div>
              <label style={styles.inputLabel}>Last name *</label>
              <input
                type="text"
                placeholder="Last name"
                style={styles.input}
                value={formData.lastName}
                onChange={e => setFormData({...formData, lastName: e.target.value})}
              />
            </div>
            <div style={{display: 'flex', gap: '12px'}}>
              <div style={{width: '100px'}}>
                <label style={styles.inputLabel}>Country</label>
                <select style={styles.input}>
                  <option>+971</option>
                  <option>+1</option>
                  <option>+44</option>
                </select>
              </div>
              <div style={{flex: 1}}>
                <label style={styles.inputLabel}>Phone Number *</label>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  style={styles.input}
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label style={styles.inputLabel}>Email Address</label>
              <input
                type="email"
                placeholder="Email"
                style={styles.input}
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label style={styles.inputLabel}>Location</label>
              <input
                type="text"
                placeholder="Location"
                style={styles.input}
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>
            <div>
              <label style={styles.inputLabel}>Company name</label>
              <input
                type="text"
                placeholder="Company name"
                style={styles.input}
                value={formData.company}
                onChange={e => setFormData({...formData, company: e.target.value})}
              />
            </div>
            <div>
              <label style={styles.inputLabel}>Department</label>
              <input
                type="text"
                placeholder="Department"
                style={styles.input}
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
              />
            </div>
            <div>
              <label style={styles.inputLabel}>Job title</label>
              <input
                type="text"
                placeholder="Job title"
                style={styles.input}
                value={formData.jobTitle}
                onChange={e => setFormData({...formData, jobTitle: e.target.value})}
              />
            </div>
            <div>
              <label style={styles.inputLabel}>Personal bio</label>
              <textarea
                placeholder="Tell us about yourself..."
                style={{...styles.input, minHeight: '100px', resize: 'none'}}
                value={formData.bio}
                onChange={e => setFormData({...formData, bio: e.target.value})}
              />
            </div>

            <div style={{marginTop: '16px'}}>
              <h4 style={{marginBottom: '12px'}}>Theme Color</h4>
              <div style={{display: 'flex', gap: '12px'}}>
                {['#E53935', '#1976D2', '#43A047', '#FF9800', '#9C27B0', '#00BCD4'].map(color => (
                  <div
                    key={color}
                    style={{
                      width: '40px',
                      height: '40px',
                      background: color,
                      borderRadius: '10px',
                      cursor: 'pointer',
                      border: formData.themeColor === color ? '3px solid #333' : 'none',
                      transition: 'transform 0.2s ease'
                    }}
                    onClick={() => setFormData({...formData, themeColor: color})}
                  />
                ))}
              </div>
            </div>

            <div style={{marginTop: '16px'}}>
              <h4 style={{marginBottom: '12px'}}>Image & logo</h4>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                {['Profile Picture', 'Company logo', 'Intro Video', 'Certificate/Brochure'].map(item => (
                  <button
                    key={item}
                    style={{
                      padding: '16px',
                      background: '#f8f9fa',
                      border: '2px dashed #ddd',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: '#666',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Icons.Plus /> {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            {Object.entries(shortcutCategories).map(([category, items]) => (
              <div key={category} style={{marginBottom: '24px'}}>
                <h4 style={{marginBottom: '12px', color: '#666', fontSize: '14px'}}>{category}</h4>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
                  {items.map(item => (
                    <button
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 16px',
                        background: formData.shortcuts?.[item] ? '#FFEBEE' : '#f8f9fa',
                        border: formData.shortcuts?.[item] ? '1px solid #E53935' : '1px solid #eee',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        color: formData.shortcuts?.[item] ? '#E53935' : '#666',
                        textTransform: 'capitalize'
                      }}
                    >
                      {SocialIcons[item] && React.createElement(SocialIcons[item], {style: {width: 16, height: 16}})}
                      {item.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Preview Card Screen
const PreviewCardScreen = ({ card, setPage }) => {
  if (!card) return null;

  const shortcuts = card.shortcuts ? Object.entries(card.shortcuts).filter(([_, v]) => v) : [];

  return (
    <div style={{minHeight: '100vh', background: '#f8f9fa'}}>
      <div style={{
        position: 'relative',
        height: '300px',
        background: `linear-gradient(180deg, ${card.themeColor} 0%, ${card.themeColor}dd 100%)`
      }}>
        <div
          style={{position: 'absolute', top: '20px', left: '20px', cursor: 'pointer', color: '#fff'}}
          onClick={() => setPage('editCard')}
        >
          <Icons.Back />
        </div>
        
        {card.profilePicture && (
          <img
            src={card.profilePicture}
            alt={card.firstName}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.9
            }}
          />
        )}
      </div>

      <div style={{
        background: '#fff',
        borderRadius: '24px 24px 0 0',
        marginTop: '-40px',
        position: 'relative',
        padding: '24px',
        minHeight: 'calc(100vh - 260px)'
      }}>
        {card.companyLogo && (
          <div style={{
            width: '80px',
            height: '80px',
            background: '#fff',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            position: 'absolute',
            top: '-40px',
            left: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}>
            <img src={card.companyLogo} alt="Logo" style={{maxWidth: '60px'}} />
          </div>
        )}

        <div style={{marginTop: card.companyLogo ? '50px' : '0'}}>
          <h1 style={{fontSize: '24px', marginBottom: '4px'}}>{card.firstName} {card.lastName}</h1>
          <p style={{color: card.themeColor, fontWeight: '600', marginBottom: '8px'}}>
            {card.jobTitle} @ {card.company}
          </p>
          <p style={{color: '#666', fontSize: '14px', marginBottom: '4px'}}>{card.department}</p>
          <p style={{color: '#666', fontSize: '14px', marginBottom: '24px'}}>{card.bio}</p>

          {shortcuts.length > 0 && (
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px'}}>
              {shortcuts.map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: '#FFEBEE',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: card.themeColor,
                    textDecoration: 'none'
                  }}
                >
                  {SocialIcons[key] ? React.createElement(SocialIcons[key]) : <Icons.Globe />}
                </a>
              ))}
            </div>
          )}

          <div style={{display: 'flex', gap: '12px', marginBottom: '24px'}}>
            <button style={{...styles.btn, ...styles.btnOutline, flex: 1}}>
              <Icons.Share /> Share
            </button>
            <button style={{...styles.btn, ...styles.btnPrimary, flex: 1, background: card.themeColor}}>
              <Icons.Save /> Save
            </button>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
            {card.phone && (
              <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  background: '#f8f9fa',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: card.themeColor
                }}>
                  <Icons.Phone />
                </div>
                <span style={{fontSize: '15px'}}>{card.phone}</span>
              </div>
            )}
            {card.email && (
              <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  background: '#f8f9fa',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: card.themeColor
                }}>
                  <Icons.Email />
                </div>
                <span style={{fontSize: '15px'}}>{card.email}</span>
              </div>
            )}
            {card.location && (
              <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  background: '#f8f9fa',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: card.themeColor
                }}>
                  <Icons.Location />
                </div>
                <span style={{fontSize: '15px'}}>{card.location}</span>
              </div>
            )}
            {card.website && (
              <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  background: '#f8f9fa',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: card.themeColor
                }}>
                  <Icons.Globe />
                </div>
                <span style={{fontSize: '15px'}}>{card.website}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function BcardApp() {
  const [page, setPage] = useState('splash');
  const [user, setUser] = useState(null);
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
    setCards(mockCards);
    setPage('cards');
  };

  const handleLogout = () => {
    setUser(null);
    setCards([]);
    setSelectedCard(null);
    setPage('splash');
  };

  const handleSaveCard = (cardData) => {
    if (selectedCard) {
      setCards(cards.map(c => c.id === selectedCard.id ? {...c, ...cardData} : c));
    } else {
      const newCard = {...cardData, id: Date.now().toString(), isActivated: true, views: 0, saves: 0, leads: []};
      setCards([...cards, newCard]);
    }
    setSelectedCard(null);
  };

  const renderPage = () => {
    switch (page) {
      case 'splash':
        return <SplashScreen setPage={setPage} />;
      case 'login':
        return <LoginScreen setPage={setPage} onLogin={handleLogin} />;
      case 'register':
        return <RegisterScreen setPage={setPage} onLogin={handleLogin} />;
      case 'forgotPassword':
        return <ForgotPasswordScreen setPage={setPage} />;
      case 'cards':
        return <MyCardsScreen cards={cards} setPage={setPage} setSelectedCard={setSelectedCard} onOpenDrawer={() => setDrawerOpen(true)} />;
      case 'share':
        return <ShareScreen cards={cards} onOpenDrawer={() => setDrawerOpen(true)} />;
      case 'activate':
        return <ActivateCardScreen onOpenDrawer={() => setDrawerOpen(true)} setPage={setPage} />;
      case 'leads':
        return <LeadsScreen cards={cards} onOpenDrawer={() => setDrawerOpen(true)} />;
      case 'analytics':
        return <AnalyticsScreen cards={cards} onOpenDrawer={() => setDrawerOpen(true)} />;
      case 'editCard':
      case 'addCard':
        return <EditCardScreen card={selectedCard} setPage={setPage} onSave={handleSaveCard} />;
      case 'preview':
        return <PreviewCardScreen card={selectedCard || cards[0]} setPage={setPage} />;
      default:
        return <SplashScreen setPage={setPage} />;
    }
  };

  const showNavBar = ['cards', 'share', 'activate', 'leads', 'analytics'].includes(page);

  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        input:focus, select:focus, textarea:focus {
          border-color: #E53935 !important;
          box-shadow: 0 0 0 3px rgba(229, 57, 53, 0.1);
        }
        
        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(229, 57, 53, 0.3);
        }
        
        button:active {
          transform: translateY(0);
        }

        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #E53935;
          border-radius: 3px;
        }
      `}</style>
      
      <div style={styles.container}>
        {renderPage()}
        
        {showNavBar && (
          <NavBar active={page} setPage={setPage} />
        )}
        
        <Drawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          user={user}
          setPage={setPage}
          onLogout={handleLogout}
        />
      </div>
    </div>
  );
}
