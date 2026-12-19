const PATHS = [
  "M4603.51 10480.05c1429.69,1402.58 6569.48,434.81 6927.09,3098.92l1657.43 5316.68 -6685.53 -35.7 -1898.99 35.7 -6.35 -3357.71 6.35 -5057.89z",
  "M15588.45 10217.1c672.38,82.09 7757.91,3069.44 8550.86,4515.77 792.96,1446.33 -1044.59,4893.91 -5198.29,4803.97 -4153.7,-89.95 -5526.42,-2945.13 -5545.37,-5603.54 -18.96,-2658.41 1520.42,-3798.3 2192.8,-3716.2z",
  "M19418.56 1551.38c2768.93,21.56 5104.72,1577.29 5083.16,4346.18 -21.56,2768.9 -2412.9,6285.33 -2774.16,6307.38 -361.25,22.08 -8168.06,-2977.33 -8146.5,-5746.26 21.56,-2768.9 3068.6,-4928.86 5837.5,-4907.3z",
  "M12000.76 3998.49c1207.74,1983.23 1008.02,4268.24 -1195.93,5355 -2203.96,1086.77 -6048.63,781.09 -6225.9,532.24 -177.3,-248.84 -1253.53,-7010.13 950.45,-8096.91 2203.96,-1086.77 5263.64,226.46 6471.38,2209.67z",
];

const VIEWBOX = "4161 1397 20341 18142";

type LogoProps = {
  className?: string;
  title?: string;
};

/** Roksana's RS mark, filled. Uses currentColor so it follows the text colour. */
export function Logo({ className, title }: LogoProps) {
  return (
    <svg
      viewBox={VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      fill="currentColor"
    >
      {title ? <title>{title}</title> : null}
      {PATHS.map((d) => (
        <path key={d.slice(0, 12)} d={d} />
      ))}
    </svg>
  );
}

/** Outline version used large in the contact section. */
export function LogoOutline({ className }: { className?: string }) {
  return (
    <svg viewBox={VIEWBOX} className={className} aria-hidden overflow="visible">
      <g fill="none" stroke="currentColor" strokeWidth={100} strokeLinejoin="round">
        {PATHS.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
    </svg>
  );
}
