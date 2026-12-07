export function lockBodyScroll() {
  const scrollY = window.scrollY;
  const originalHtmlOverflow = document.documentElement.style.overflow;
  const originalBody = {
    overflow: document.body.style.overflow,
    position: document.body.style.position,
    top: document.body.style.top,
    left: document.body.style.left,
    right: document.body.style.right,
  };

  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollY}px`;
  document.body.style.left = '0';
  document.body.style.right = '0';

  return () => {
    document.documentElement.style.overflow = originalHtmlOverflow;
    document.body.style.overflow = originalBody.overflow;
    document.body.style.position = originalBody.position;
    document.body.style.top = originalBody.top;
    document.body.style.left = originalBody.left;
    document.body.style.right = originalBody.right;
    window.scrollTo({ top: scrollY, behavior: 'instant' });
  };
}
