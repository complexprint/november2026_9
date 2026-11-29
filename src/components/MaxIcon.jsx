import React from 'react';

/**
 * Иконка российского мессенджера MAX (Макс).
 * Официальная форма логотипа с фирменным градиентом.
 */
export const MaxIcon = ({ size = 20, className = "" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1000 1000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="max-grad-bg"
          x1="117.8"
          y1="760.5"
          x2="1000"
          y2="500"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="0.6" stopColor="#6366f1" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="1000" height="1000" rx="250" fill="url(#max-grad-bg)" />
      <path
        fill="#ffffff"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M508.2 878.3c-75 0-109.9-11-170.5-54.8-38.3 49.3-159.7 87.8-165 21.9 0-49.5-11-91.2-23.4-136.9-14.8-56.2-31.5-118.8-31.5-209.5 0-216.6 177.7-379.6 388.3-379.6 210.8 0 376 171 376 381.6.7 207.3-166.6 376.1-373.9 377.2zm3.1-571.6c-102.6-5.3-182.5 65.7-200.2 177-14.6 92.2 11.3 204.4 33.4 210.2 10.6 2.6 37.2-19 53.8-35.6a189.8 189.8 0 0 0 92.7 33c106.3 5.1 197.1-75.8 204.2-181.9 4.2-106.4-77.7-196.5-184-202.6z"
      />
    </svg>
  );
};

export default MaxIcon;
