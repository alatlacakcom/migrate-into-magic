export const Logo = () => (
  <div className="flex items-center gap-2">
    <svg
      id="logo-7"
      width="45"
      height="45"
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <path
        opacity="0.1"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21ZM14.149 15.1848C13.4576 17.1053 10.6665 16.8584 10.323 14.8464C10.2169 14.2248 9.72996 13.7379 9.10837 13.6318C7.09631 13.2882 6.84941 10.4971 8.76993 9.80572L12.6761 8.39948C14.4674 7.75462 16.2001 9.48732 15.5553 11.2786L14.149 15.1848Z"
        // Warna hitam di light mode, biru di dark mode
        className="stroke-black dark:fill-blue-500"
          />
          <path
        d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
        // Warna hitam di light mode, biru di dark mode
        className="stroke-blue-300 dark:fill-blue-500"
        strokeWidth="1"
      />
      <path
        d="M13.9137 15.1001L15.32 11.1939C15.8932 9.60167 14.353 8.06149 12.7608 8.6347L8.85455 10.0409C7.1758 10.6453 7.39162 13.085 9.15038 13.3853C9.87655 13.5093 10.4454 14.0781 10.5694 14.8043C10.8696 16.5631 13.3094 16.7789 13.9137 15.1001Z"
        // Warna hitam di light mode, putih di dark mode
        className="stroke-black dark:fill-[#FFF]"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    
    {/* Logo Text - Hidden on mobile */}
    <span className="hidden sm:block text-xl font-bold text-black dark:text-blue-500">
      AlatLacak.com
    </span>
  </div>
);
