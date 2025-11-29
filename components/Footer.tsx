export default function Footer(){
  return (
    <footer className="bg-white/60 border-t py-6 mt-12">
      <div className="container mx-auto px-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} The Moments — Built with ❤️ using Next.js
      </div>
    </footer>
  )
}
