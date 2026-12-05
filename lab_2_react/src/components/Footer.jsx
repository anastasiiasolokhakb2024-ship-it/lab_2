function Footer() {
  return (
    <footer>
      <p><strong>OS:</strong> {navigator.platform}</p>
      <p><strong>Browser:</strong> {navigator.userAgent}</p>
    </footer>
  );
}

export default Footer;