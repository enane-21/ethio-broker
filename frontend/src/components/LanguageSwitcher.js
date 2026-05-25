// import React from "react";
// import { useTranslation } from "react-i18next";

// const LanguageSwitcher = () => {
//   const { i18n } = useTranslation();

//   const changeLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     // Save language preference to localStorage
//     localStorage.setItem("preferred-language", lng);
//   };

//   const currentLanguage = i18n.language;

//   return (
//     <div className="flex items-center space-x-2">
//       <button
//         onClick={() => changeLanguage("en")}
//         className={`px-3 py-1 rounded-md text-sm font-medium transition duration-300 ${
//           currentLanguage === "en"
//             ? "bg-blue-600 text-white"
//             : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//         }`}
//       >
//         EN
//       </button>
//       <button
//         onClick={() => changeLanguage("am")}
//         className={`px-3 py-1 rounded-md text-sm font-medium transition duration-300 ${
//           currentLanguage === "am"
//             ? "bg-blue-600 text-white"
//             : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//         }`}
//       >
//         አማ
//       </button>
//     </div>
//   );
// };

// export default LanguageSwitcher;

import React from "react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    // Save language preference to localStorage
    localStorage.setItem("preferred-language", lng);
  };

  const currentLanguage = i18n.language;

  return (
    <div className="flex items-center space-x-2">
      <select
        value={currentLanguage}
        onChange={(e) => changeLanguage(e.target.value)}
        className="px-3 py-1 rounded-md text-sm font-medium border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
      >
        <option value="en">English</option>
        <option value="am">አማርኛ</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;
