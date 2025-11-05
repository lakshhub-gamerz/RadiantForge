export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              RadiantY
            </span>
          </h3>
          <p className="text-gray-400 mb-6">
            Crafting beautiful digital experiences, one line of code at a time.
          </p>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} RadiantY. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
