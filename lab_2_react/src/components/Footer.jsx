function Footer() {
  return (
    <footer className="mt-6 space-y-1 break-words text-center text-sm text-slate-500">
      <p><strong>OS:</strong> {navigator.platform}</p>
      <p><strong>Browser:</strong> {navigator.userAgent}</p>
    </footer>
  );
}

export default Footer;