export function renderNavbar() {
  return `
    <nav class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">

        <h1 class="text-2xl font-bold text-blue-600">
          SmartStore
        </h1>

        <div class="hidden md:flex gap-6">
          <a href="index.html" class="hover:text-blue-600">Home</a>
          <a href="about.html" class="hover:text-blue-600">About</a>
        </div>

        <a href="index.html"
           class="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Shop
        </a>

      </div>
    </nav>
  `;
}