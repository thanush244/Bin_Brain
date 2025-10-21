import { useEffect, useRef, useState } from 'react';

const WaterRippleEffect = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const lastRippleTime = useRef(0);

  useEffect(() => {
    // Check if device is mobile/tablet
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768 || 'ontouchstart' in window;
      setIsMobile(mobile);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Don't initialize on mobile devices
    if (isMobile) {
      return;
    }

    // Handle mouse movement
    const handleMouseMove = (e) => {
      // Limit ripple creation to once every 100ms
      const now = Date.now();
      if (now - lastRippleTime.current > 100) {
        createRipple(e.clientX, e.clientY);
        lastRippleTime.current = now;
      }
    };
    
    const createRipple = (x, y) => {
      // Create ripple element
      const ripple = document.createElement('div');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      // Add to container
      if (containerRef.current) {
        containerRef.current.appendChild(ripple);
      }
      
      // Remove after animation completes
      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.parentNode.removeChild(ripple);
        }
      }, 1500);
    };
    
    // Add event listener
    window.addEventListener('mousemove', handleMouseMove);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);
  
  // Don't render on mobile devices
  if (isMobile) {
    return null;
  }
  
  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 overflow-hidden"
    />
  );
};

export default WaterRippleEffect;