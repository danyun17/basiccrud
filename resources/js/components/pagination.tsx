import React from "react";
import { Link } from "@inertiajs/react";

const Pagination = ({ links }) => {
  return (
    <nav aria-label="Page navigation">
      <ul className="inline-flex -space-x-px text-base h-10">
        {links.map((link, i) => (
          <li key={i}>
            {link.url ? (
              <Link
                href={link.url}
                className={`flex items-center justify-center px-4 h-10 leading-tight 
                  ${link.active ? "bg-slate-700 text-white" : "bg-white text-gray-500"}
                  border border-gray-300 hover:bg-gray-100 hover:text-gray-700
                  dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 
                  dark:hover:bg-gray-700 dark:hover:text-white`}
              >
                <span dangerouslySetInnerHTML={{ __html: link.label }} />
              </Link>
            ) : (
              <span
                className="flex items-center justify-center px-4 h-10 leading-tight text-gray-400 border border-gray-300 dark:border-gray-700"
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Pagination;
