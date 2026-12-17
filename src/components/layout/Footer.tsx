export default function Footer() {
  return (
    <footer className="w-full shrink-0 px-4 pb-4 sm:px-6 lg:px-8">
      <div className="glass px-4 py-4 text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Parkwise - MIT Licenced and All Rights Reserved to Sravan Kumar Nuthalapati
      </div>
    </footer>
  );
}
