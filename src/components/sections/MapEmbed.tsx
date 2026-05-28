export default function MapEmbed() {
  return (
    <div className="relative w-full h-full min-h-[200px] rounded-xl overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2895.5!2d-80.5378!3d43.4667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882bf3f1a2b3c4d5%3A0x6a7b8c9d0e1f2a3b!2s632+Colby+Dr+A%2C+Waterloo%2C+ON+N2V+1A2!5e0!3m2!1sen!2sca!4v1"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '200px' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Namsot Auto Repairs location"
        className="rounded-xl"
      />
    </div>
  )
}
