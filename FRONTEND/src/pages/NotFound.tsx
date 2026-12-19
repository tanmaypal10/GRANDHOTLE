import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Hotel, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="text-center">
        <Hotel className="h-10 w-10 text-champagne mx-auto mb-6" />
        <div className="eyebrow mb-4">Error 404</div>
        <h1 className="text-5xl md:text-6xl font-display font-medium text-ink mb-4">Page Not Found</h1>
        <p className="text-[#858585] font-light mb-8">The page you are looking for does not exist or has been moved.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-ink text-ivory px-8 py-3.5 text-sm font-medium tracking-[0.15em] uppercase hover:bg-champagne hover:text-ink transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
