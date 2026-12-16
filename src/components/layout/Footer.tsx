export default function Footer() {
  return (
    <footer className="border-t">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6 text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Parkwise
      </div>
    </footer>
  );
}
