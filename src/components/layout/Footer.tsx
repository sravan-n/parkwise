export default function Footer() {
  return (
    <footer className="w-full px-4 pb-4 sm:px-6 lg:px-8">
      <div className="glass px-4 py-4 text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Parkwise
      </div>
    </footer>
  );
}
