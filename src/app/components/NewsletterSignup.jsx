export default function NewsletterSignup() {
  return (
    <section className="bg-white py-16 px-6 text-center">
      <h3 className="text-lg font-semibold mb-4">
        Sign up for exclusive offers, photo tips, gift ideas, and new products
      </h3>
      <form className="flex flex-col sm:flex-row justify-center max-w-md mx-auto">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-full sm:rounded-l-full sm:rounded-r-none text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="mt-3 sm:mt-0 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full sm:rounded-l-none sm:rounded-r-full text-sm font-medium transition"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
}
