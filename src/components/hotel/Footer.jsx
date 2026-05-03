export default function Footer() {
  return (
    <footer className="border-t border-border/30 py-12 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#" className="font-heading text-xl tracking-wide font-light text-foreground">
          Pashmoly
        </a>
        <div className="flex items-center gap-8">
          <a href="#stays" className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors">
            Stays
          </a>
          <a href="#experience" className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors">
            Experience
          </a>
          <a href="#gallery" className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors">
            Gallery
          </a>
          <a href="#contact" className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
        </div>
        <p className="font-body text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Pashmoly Hotel
        </p>
      </div>
    </footer>
  );
}
