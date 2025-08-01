import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white text-gray-800 min-h-screen">
      <Head>
        <title>Hall & Co. Education</title>
        <meta name="description" content="Your one-stop hub for tutoring, educational resources, and classroom tools." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="text-2xl font-bold">Hall & Co. Education</div>
          <nav className="space-x-4 hidden sm:flex">
            <Link href="/tutoring" target="_blank">Tutoring</Link>
            <Link href="/shop" target="_blank">Shop</Link>
            <Link href="https://www.teacherspayteachers.com/Store/Better-Call-Hall" target="_blank">TPT Store</Link>
            <Link href="/contact" target="_blank">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="relative bg-cover bg-center h-[500px]" style={{ backgroundImage: 'url(/images/hero-classroom.jpg)' }}>
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Welcome to Hall & Co. Education</h1>
          <p className="text-lg sm:text-xl max-w-2xl mb-6">Tools for teachers. Support for families. Confidence for kids.</p>
          <a href="#email" className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100">
            Join Our Email List
          </a>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md text-center">
            <img src="/images/icon-tutoring.png" alt="Tutoring Icon" className="w-20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">K–6 Tutoring</h3>
            <p className="text-sm">Personalized, real-world tutoring for reading and math led by certified teachers.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md text-center">
            <img src="/images/icon-resources.png" alt="Resources Icon" className="w-20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Classroom Resources</h3>
            <p className="text-sm">Engaging TPT products designed for upper elementary with a balance of fun and rigor.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md text-center">
            <img src="/images/icon-digital.png" alt="Digital Products Icon" className="w-20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Downloadable eBooks</h3>
            <p className="text-sm">Teacher and parent-focused digital guides for connection, mindset, and confidence building.</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-8">Shop Our Digital Library</h2>
        <div className="max-w-4xl mx-auto">
          <iframe
            src="https://tq7mvk-hi.myshopify.com/"
            title="Shopify Store Preview"
            className="w-full h-[600px] border rounded-xl shadow"
          ></iframe>
        </div>
      </section>

      <section id="email" className="py-16 px-6 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Stay in the Know</h2>
        <p className="text-lg mb-6">Join our list to get updates, freebies, and exclusive content straight to your inbox.</p>
        <div className="max-w-xl mx-auto">
          <iframe
            src="https://hall-co-education.kit.com/47f56b1885"
            height="200"
            width="100%"
            frameBorder="0"
            scrolling="no"
            title="Email Signup"
          ></iframe>
        </div>
      </section>

      <footer className="bg-gray-900 text-white text-center py-6">
        <p className="text-sm">© {new Date().getFullYear()} Hall & Co. Education. All rights reserved.</p>
      </footer>
    </div>
  );
}