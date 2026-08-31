export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <img 
            src="https://blogger.googleusercontent.com/img/a/AVvXsEhUcyB4TrDLEFIlXYYBBqKHRY4kX7x-sWIKQkbC1FRouziREnPDoyyZmguA2AKj4gt8JPGCrXWBNaw4D-hKjMtGzuwaBU2UgUezhVE4ZM2R7NhT91xStHgcUo2jdmTFooNKbALEVl7Fm9I_LtGo19rB78O3bkPhxpIAVSpORcLFecQTYPoAIsHc_M70x4mQ" 
            alt="Hicham SABIRI" 
            className="h-14 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
            referrerPolicy="no-referrer"
          />
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Hicham SABIRI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
