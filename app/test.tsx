export default function SimplePage() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Medical Booking Platform</h1>
      <p>Language: English</p>
      <p>Status: Working</p>
      <nav>
        <a href="/en" style={{ marginRight: '10px' }}>English</a>
        <a href="/fa" style={{ marginRight: '10px' }}>فارسی</a>
        <a href="/doctors" style={{ marginRight: '10px' }}>Doctors</a>
        <a href="/contact" style={{ marginRight: '10px' }}>Contact</a>
      </nav>
    </div>
  );
}