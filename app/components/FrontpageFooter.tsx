export default function FrontpageFooter() {
  return (
    <footer className="border-t border-primary-brown w-full text-center pt-4 pb-1 font-serif">
      <div className="flex justify-center gap-8 mb-4">
        <div>
          <p className="font-bold">Community</p>
          <ul>
            <li className="text-sm">Readers & Supporters</li>
            <li className="text-sm">Join our Discord</li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Support</p>
          <ul>
            <li className="text-sm">About BookSpace</li>
            <li className="text-sm">Contact Support</li>
            <li className="text-sm">Our Policies</li>
            <li className="text-sm">FAQ</li>
          </ul>
        </div>
      </div>
      <div className="flex justify-center">
        {/* TODO - replace letters with logos */}
        <ul className="flex gap-4">
          <li className="text-sm p-1 border rounded-full">In</li>
          <li className="text-sm p-1 border rounded-full">Di</li>
          <li className="text-sm p-1 border rounded-full">Tw</li>
          <li className="text-sm p-1 border rounded-full">Fa</li>
          <li className="text-sm p-1 border rounded-full">Li</li>
        </ul>
      </div>
      <div className="pt-2">
        <p className="text-xs">© 2026 BookSpace. All rights reserved.</p>
      </div>
    </footer>
  );
}
