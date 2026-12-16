export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Parkwise
      </div>
    </footer>
  );
}
