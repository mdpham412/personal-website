'use client';

import { useEffect, useState } from 'react';

function calcAge(birthdate) {
  const [y, m, d] = birthdate.split('-').map(Number);
  if (!y || !m || !d) return '';
  const now = new Date();
  let age = now.getFullYear() - y;
  const beforeBirthday =
    now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d);
  if (beforeBirthday) age -= 1;
  return String(age);
}

export default function Age({ birthdate }) {
  const [age, setAge] = useState(() => calcAge(birthdate));

  useEffect(() => {
    setAge(calcAge(birthdate));
  }, [birthdate]);

  return <span suppressHydrationWarning>{age}</span>;
}
