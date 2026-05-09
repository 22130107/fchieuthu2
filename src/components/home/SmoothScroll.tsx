interface SmoothScrollProps {
  children: React.ReactNode;
}

// Lenis được khởi tạo global trong main.tsx — component này chỉ là wrapper
export default function SmoothScroll({ children }: SmoothScrollProps) {
  return <>{children}</>;
}
