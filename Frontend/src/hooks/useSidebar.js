import { useState, useCallback } from 'react';

export function useSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem('sidebarCollapsed') === 'true';
  });
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggle = useCallback(() => {
    setIsCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('sidebarCollapsed', String(next));
      return next;
    });
  }, []);

  const toggleMobile = useCallback(() => setIsMobileOpen(prev => !prev), []);
  const closeMobile  = useCallback(() => setIsMobileOpen(false), []);

  const collapse = useCallback(() => {
    setIsCollapsed(true);
    localStorage.setItem('sidebarCollapsed', 'true');
  }, []);

  const expand = useCallback(() => {
    setIsCollapsed(false);
    localStorage.setItem('sidebarCollapsed', 'false');
  }, []);

  return { isCollapsed, toggle, collapse, expand, isMobileOpen, toggleMobile, closeMobile };
}
