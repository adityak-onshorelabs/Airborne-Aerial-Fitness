/** Small "Adults · Level 1" chips, matching the tags on the app's class cards. */
export function ClassTags({
  audience,
  level,
  className = "",
}: {
  audience: string;
  level: string;
  className?: string;
}) {
  const chip =
    "rounded-full border px-2.5 py-0.5 font-sans text-[0.68rem] font-medium leading-5";
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      <span className={`${chip} border-ink/15 text-ink/70`}>{audience}</span>
      <span className={`${chip} border-teal/40 bg-teal/10 text-deep-teal`}>{level}</span>
    </div>
  );
}
