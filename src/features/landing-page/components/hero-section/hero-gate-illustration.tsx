import '@/styles/hero-gate.css';
import { cn } from '@/lib/utils';

type THeroGateIllustrationProps = {
  className?: string;
};

/**
 * Animated Nazrul City main gate for the home hero.
 * Plain SVG + CSS (src/styles/hero-gate.css): it ships no JavaScript.
 * `slice` fills any box the parent gives it and trims the far edges of the scene.
 */
export function HeroGateIllustration({ className }: Readonly<THeroGateIllustrationProps>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-labelledby="hero-gate-title"
      className={cn('hero-gate', className)}
    >
      <title id="hero-gate-title">
        নজরুল সিটির প্রধান গেট ও লাল ছাদের বাড়ির দৃশ্য, সাথে জমি বা ফ্ল্যাট কেনার পাঁচ ধাপের
        প্রক্রিয়া: প্রথম যোগাযোগ, সরেজমিন পরিদর্শন, স্বচ্ছ মূল্য নির্ধারণ, কাগজপত্র যাচাই ও দলিল
        এবং দখল বুঝিয়ে দিয়ে ক্রেতার নামে সাইনবোর্ড টানানো।
      </title>

      <defs>
        <linearGradient id="hero-gate-sky-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="hero-gate-stop-sky" />
          <stop offset="1" className="hero-gate-stop-sky-glow" />
        </linearGradient>
        <linearGradient id="hero-gate-beam-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="hero-gate-stop-sun" stopOpacity={0.45} />
          <stop offset="1" className="hero-gate-stop-sun" stopOpacity={0} />
        </linearGradient>
        <clipPath id="hero-gate-door">
          <rect x="502" y="212" width="196" height="208" />
        </clipPath>
        {/* One tree, reused at different sizes. Its fill comes from the parent group. */}
        <g id="hero-gate-tree-shape">
          <path className="hero-gate-ink fill-none" d="M0 0V-36M0-20L9-30" />
          <path
            className="hero-gate-ink"
            d="M-34-44C-50-60-30-92-6-88C6-104 38-92 34-66C50-54 40-30 18-34C6-24-20-26-34-44Z"
          />
          <path
            className="fill-none stroke-illustration-paper"
            strokeOpacity={0.45}
            strokeWidth={3}
            strokeLinecap="round"
            d="M-14-80C-4-88 12-88 18-80"
          />
        </g>
        <rect
          id="hero-gate-post"
          className="hero-gate-ink fill-illustration-wall"
          x="-7"
          y="322"
          width="14"
          height="98"
        />
      </defs>

      <rect y="420" width="1200" height="80" className="fill-illustration-ground" />

      {/* Distant towers, the blue towers of the logo: from plots to flats. */}
      <g className="hero-gate-tower hero-gate-tower-left">
        <path
          className="hero-gate-ink fill-illustration-tower"
          d="M105 330V192Q140 172 175 192V330Z"
        />
        <path
          className="fill-none stroke-illustration-navy"
          strokeOpacity={0.75}
          strokeWidth={5}
          strokeLinecap="round"
          d="M108 212Q140 198 172 212M108 232Q140 218 172 232M108 252Q140 238 172 252M108 272Q140 258 172 272M108 292Q140 278 172 292M108 312Q140 298 172 312"
        />
      </g>
      <g className="hero-gate-tower hero-gate-tower-right">
        <path
          className="hero-gate-ink fill-illustration-tower-shade"
          d="M1110 330V150L1136 166V330Z"
        />
        <path className="hero-gate-ink fill-illustration-tower" d="M1040 330V150H1110V330Z" />
        <path
          className="fill-none stroke-illustration-navy"
          strokeOpacity={0.7}
          strokeWidth={6}
          strokeLinecap="round"
          d="M1054 172H1096M1054 196H1096M1054 220H1096M1054 244H1096M1054 268H1096M1054 292H1096"
        />
      </g>

      <g className="fill-illustration-tree-far">
        <g className="hero-gate-tree hero-gate-tree-8">
          <use href="#hero-gate-tree-shape" transform="translate(-10 360) scale(.8)" />
        </g>
        <g className="hero-gate-tree hero-gate-tree-4">
          <use href="#hero-gate-tree-shape" transform="translate(170 360) scale(.8)" />
        </g>
        <g className="hero-gate-tree hero-gate-tree-3">
          <use href="#hero-gate-tree-shape" transform="translate(1030 360) scale(.8)" />
        </g>
        <g className="hero-gate-tree hero-gate-tree-7">
          <use href="#hero-gate-tree-shape" transform="translate(1210 360) scale(.8)" />
        </g>
      </g>
      <g className="fill-secondary">
        <g className="hero-gate-tree hero-gate-tree-6">
          <use href="#hero-gate-tree-shape" transform="translate(70 362) scale(1.1)" />
        </g>
        <g className="hero-gate-tree hero-gate-tree-2">
          <use href="#hero-gate-tree-shape" transform="translate(250 362) scale(1.05)" />
        </g>
        <g className="hero-gate-tree hero-gate-tree-1">
          <use href="#hero-gate-tree-shape" transform="translate(945 362) scale(1.05)" />
        </g>
        <g className="hero-gate-tree hero-gate-tree-5">
          <use href="#hero-gate-tree-shape" transform="translate(1135 362) scale(1.1)" />
        </g>
      </g>

      {/* Boundary wall with the red rail and posts */}
      <g className="hero-gate-wall-fill">
        <rect y="330" width="485" height="90" className="fill-illustration-wall" />
        <rect x="715" y="330" width="485" height="90" className="fill-illustration-wall" />
        <path
          className="fill-none stroke-illustration-ink"
          strokeOpacity={0.3}
          strokeWidth={2}
          strokeLinecap="round"
          d="M380 356h26M424 372h30M300 392h24M330 360h18M410 398h28M218 370h30M150 396h22M790 360h26M840 384h30M900 364h22M960 398h26M1040 372h30M90 364h24M1100 392h24"
        />
        <path className="fill-none stroke-primary" strokeWidth={5} d="M0 336H462M738 336H1200" />
        <use href="#hero-gate-post" x="65" />
        <use href="#hero-gate-post" x="205" />
        <use href="#hero-gate-post" x="345" />
        <use href="#hero-gate-post" x="855" />
        <use href="#hero-gate-post" x="995" />
        <use href="#hero-gate-post" x="1135" />
      </g>
      <path
        className="hero-gate-ink hero-gate-dash hero-gate-wall-line fill-none"
        pathLength={1}
        d="M485 330H0"
      />
      <path
        className="hero-gate-ink hero-gate-dash hero-gate-wall-line fill-none"
        pathLength={1}
        d="M715 330H1200"
      />

      {/* Road leading out of the gate, lit by the rising sun */}
      <path className="fill-illustration-road" d="M502 420L698 420L770 500L430 500Z" />
      <path
        className="hero-gate-beam"
        fill="url(#hero-gate-beam-gradient)"
        d="M502 420L698 420L790 500L410 500Z"
      />

      {/* The view through the open gate */}
      <g className="hero-gate-inside" clipPath="url(#hero-gate-door)">
        <rect x="502" y="212" width="196" height="208" fill="url(#hero-gate-sky-gradient)" />
        <g className="hero-gate-sun">
          <circle cx="600" cy="318" r="58" className="fill-illustration-sun" opacity={0.25} />
          <circle className="hero-gate-ink fill-illustration-sun" cx="600" cy="318" r="24" />
        </g>
        <path className="fill-illustration-grass" d="M502 318H698V420H502Z" />
        <path className="hero-gate-ink fill-none" d="M502 318H698" />
        <circle className="hero-gate-ink fill-secondary" cx="522" cy="308" r="9" />
        <circle className="hero-gate-ink fill-secondary" cx="680" cy="309" r="8" />
        <path
          className="hero-gate-ink fill-illustration-road"
          d="M590 318L610 318L676 420L524 420Z"
        />
        <path
          className="fill-none stroke-illustration-ink"
          strokeWidth={2}
          strokeDasharray="8 10"
          d="M600 324V420"
        />
        <path
          className="hero-gate-ink fill-none"
          d="M568 352v-10M548 384v-12M530 414v-14M632 352v-10M652 384v-12M670 414v-14"
        />
        <g className="hero-gate-house">
          <path className="hero-gate-ink fill-illustration-paper" d="M512 362V338H548V362Z" />
          <path className="hero-gate-ink fill-primary" d="M504 341L530 316L556 341Z" />
          <path className="hero-gate-ink fill-none" d="M518 362V350H527V362" />
          <rect x="533" y="344" width="10" height="10" className="fill-illustration-ink" />
          <path
            className="stroke-illustration-paper"
            strokeWidth={1.6}
            d="M538 344V354M533 349H543"
          />
        </g>
        <g className="hero-gate-tree hero-gate-tree-inner fill-secondary">
          <use href="#hero-gate-tree-shape" transform="translate(670 364) scale(.42)" />
        </g>
      </g>

      {/* Gate doors: they start closed and fold open towards the pillars */}
      <g className="hero-gate-leaf hero-gate-leaf-left">
        <rect
          className="hero-gate-ink fill-illustration-navy"
          x="502"
          y="214"
          width="98"
          height="206"
        />
        <path
          className="stroke-illustration-paper"
          strokeOpacity={0.4}
          strokeWidth={2}
          d="M515 218V416M528 218V416M541 218V416M554 218V416M567 218V416M580 218V416M593 218V416M502 252H600M502 382H600"
        />
      </g>
      <g className="hero-gate-leaf hero-gate-leaf-right">
        <rect
          className="hero-gate-ink fill-illustration-navy"
          x="600"
          y="214"
          width="98"
          height="206"
        />
        <path
          className="stroke-illustration-paper"
          strokeOpacity={0.4}
          strokeWidth={2}
          d="M607 218V416M620 218V416M633 218V416M646 218V416M659 218V416M672 218V416M685 218V416M600 252H698M600 382H698"
        />
      </g>

      {/* Pillars, caps and arch */}
      <g className="fill-illustration-wall">
        <path
          className="hero-gate-ink hero-gate-dash hero-gate-pillar hero-gate-pillar-left"
          pathLength={1}
          d="M468 420V212H502V420"
        />
        <path
          className="hero-gate-ink hero-gate-dash hero-gate-pillar hero-gate-pillar-right"
          pathLength={1}
          d="M698 420V212H732V420"
        />
        <path
          className="hero-gate-ink hero-gate-dash hero-gate-pillar hero-gate-cap-left"
          pathLength={1}
          d="M462 212V200Q462 198 464 198H506Q508 198 508 200V212Z"
        />
        <path
          className="hero-gate-ink hero-gate-dash hero-gate-pillar hero-gate-cap-right"
          pathLength={1}
          d="M692 212V200Q692 198 694 198H736Q738 198 738 200V212Z"
        />
        <path
          className="hero-gate-ink hero-gate-dash hero-gate-pillar hero-gate-arch fill-none"
          pathLength={1}
          d="M485 198Q600 96 715 198"
        />
      </g>
      <g className="hero-gate-finial">
        <circle className="hero-gate-ink fill-primary" cx="485" cy="190" r="7" />
        <circle className="hero-gate-ink fill-primary" cx="715" cy="190" r="7" />
      </g>

      {/* Name board: green "ন" mark + "জরুল সিটি" */}
      <g className="hero-gate-board">
        <path className="hero-gate-ink fill-none" d="M548 157V166M652 157V166" />
        <rect
          x="522"
          y="166"
          width="158"
          height="44"
          rx="6"
          className="fill-illustration-paper stroke-primary"
          strokeWidth={3.5}
        />
        <rect x="528" y="172" width="32" height="32" className="fill-secondary" />
        <path
          className="fill-illustration-paper"
          d="M546.9 196.3V190.1L547 188.4L546.9 185.7V181.1H550.7V196.3ZM535.2 182.6 535 179.7H550.2L550.4 182.6ZM537.2 192.7Q537.1 192.1 537 191.5Q537 190.9 537 190.3Q537 187.7 538.3 186.4Q539.6 185 542.1 185Q543.4 185 544.4 185.4Q545.3 185.8 545.9 186.5Q546.6 187.1 546.9 187.9H547.2L547 192.2Q546.5 191 545.8 190.1Q545.2 189.3 544.5 188.9Q543.8 188.5 543 188.5Q541.9 188.5 541.4 189Q540.8 189.6 540.8 190.8Q540.8 191.3 540.9 191.8Q540.9 192.2 541 192.7ZM549.2 181.1H550.7V186.7H549.2ZM549.2 182.6V179.7H552.8L553 182.6Z"
        />
        <path
          className="fill-illustration-ink"
          d="M576 197.4Q572.6 197.4 570.7 195.8Q568.9 194.1 568.7 190.9L568.6 187.6H571.7L571.9 190.7Q571.9 191.6 572.1 192.3Q572.4 193 572.9 193.6Q573.3 194.1 574.1 194.4Q574.9 194.7 576 194.7Q577.4 194.7 578.3 194.1Q579.1 193.6 579.1 192.4Q579.1 192 579.1 191.7Q579.1 191.4 579.1 191.1Q579.1 190.9 579.1 190.6L580.7 191.4L579.8 191.9Q579.1 192.2 578.5 192.4Q577.8 192.5 577 192.5Q575.4 192.5 574.4 191.7Q573.5 190.9 573.5 189.3V189.1Q573.5 188 573.9 187.2Q574.3 186.5 575.1 185.9Q575.9 185.4 576.9 185.1L578.7 185.3L579.7 186.3Q578.8 186.5 578.1 186.8Q577.4 187.2 577 187.7Q576.6 188.3 576.6 189V189.1Q576.6 189.7 576.9 189.9Q577.1 190.2 577.6 190.2Q577.9 190.2 578.2 190Q578.6 189.9 578.9 189.7L579.6 189.3L582 190.4Q582.1 190.8 582.1 191.1Q582.1 191.5 582.1 191.9Q582.1 192.3 582.1 192.7Q582.1 195 580.6 196.2Q579 197.4 576 197.4ZM583.8 197.7Q583.8 197.2 583.8 196.6Q583.7 196.1 583.7 195.5Q583.7 194.9 583.7 194.3Q583.7 193.4 583.7 192.5Q583.8 191.6 583.9 190.7Q584 189.8 584.2 188.9L585.9 190Q584.1 189.9 582.7 189.3Q581.2 188.7 580.3 187.8Q579.3 186.8 578.9 185.6L581.7 185.2Q582.2 186 583 186.6Q583.8 187.2 584.9 187.6Q585.9 188 587.2 188.1Q587.1 189 587 190.1Q587 191.1 586.9 192.2Q586.9 193.3 586.9 194.3Q586.9 195.1 586.9 196Q586.9 196.9 586.9 197.7ZM567.1 185.8 566.9 183.4H589L589.2 185.8ZM588.1 185.8 587.9 183.4H600.5V185.8ZM597.7 197.5 589.4 194V189.2Q591.5 188.3 593.9 187.5Q596.4 186.8 598.8 186.3L599.3 189.1Q597.9 189.3 596.6 189.7Q595.2 190 593.9 190.5Q592.5 190.9 591.4 191.5L592.6 189.9V193.7L591.4 192L597.6 194.6L597.4 195.4L597.3 192.8V188.2L597.3 187.4V185.3H600.5V197.5ZM599.2 184.6H600.5V189.3H599.2ZM599.2 185.8V183.4H602.3L602.4 185.8ZM592.8 200.1Q591.9 200.1 591.5 199.7Q591 199.2 591 198.4V198.4Q591 197.6 591.5 197.1Q591.9 196.6 592.8 196.6Q593.6 196.6 594.1 197.1Q594.5 197.6 594.5 198.4V198.4Q594.5 199.2 594 199.7Q593.6 200.1 592.8 200.1ZM599.4 185.8V183.4H607.8L608 185.8ZM601.8 190 602 187.4Q602.1 187.4 602.3 187.4Q602.4 187.4 602.5 187.4Q604.6 187.4 605.6 188.2Q606.6 189.1 606.6 190.8V191Q606.6 192.7 605.5 193.7Q604.3 194.6 602.1 194.6Q601.4 194.6 600.6 194.5Q599.9 194.3 599.2 194V191.6Q599.9 191.9 600.6 192Q601.3 192.2 602 192.2Q602.7 192.2 603.1 191.9Q603.4 191.6 603.4 191V190.7Q603.4 190.3 603.2 190.1Q603 189.9 602.5 189.9Q602.3 189.9 602.1 189.9Q601.9 189.9 601.8 190ZM613 195.9Q610.8 195.9 609.6 194.8Q608.4 193.8 608.4 191.7V191.4Q608.4 189.3 609.5 188.2Q610.6 187.1 612.6 187.1Q613.9 187.1 614.8 187.6Q615.7 188.1 616 189H616.1Q616.3 188.1 616.9 187.6Q617.5 187.1 618.5 187.1Q619.2 187.1 619.7 187.4Q620.2 187.7 620.4 188.3L621 188.5L620 190.7Q619.9 190.3 619.6 190.1Q619.3 189.9 618.8 189.9Q618.4 189.9 618.1 190Q617.8 190.2 617.7 190.5Q617.6 190.8 617.6 191.3L617.5 192.4H614.8L614.8 191.3Q614.7 190.7 614.3 190.3Q613.9 189.9 613.2 189.9Q612.4 189.9 612 190.3Q611.7 190.7 611.7 191.4V191.7Q611.7 192.5 612.1 192.9Q612.5 193.3 613.3 193.3Q613.5 193.3 613.8 193.3Q614 193.3 614.2 193.2L614 195.8Q613.7 195.8 613.5 195.8Q613.3 195.9 613 195.9ZM607.4 185.8 607.2 183.4H623.1V185.8ZM620 197.5V190L620.1 189.1L620 187V185.1H623.1V197.5ZM621.8 184.6H623.1V189.3H621.8ZM621.8 185.8V183.4H624.9L625.1 185.8ZM637.1 177.7Q638.4 177.7 639.6 177.8Q640.8 178 641.8 178.3Q642.9 178.5 643.8 178.9L644.1 181.4H644Q642.9 181 641.8 180.7Q640.7 180.5 639.7 180.4Q638.6 180.3 637.5 180.3Q635.9 180.3 634.8 180.6Q633.8 180.9 633.4 181.6Q632.9 182.3 632.9 183.3V184H629.7V183.1Q629.7 181.3 630.5 180.1Q631.4 178.9 633 178.3Q634.6 177.7 637.1 177.7ZM629.7 197.5V185.1H632.9V197.5ZM627.9 185.8 627.8 183.4H632.8V185.8ZM631.6 184.6H632.9V189.3H631.6ZM631.6 185.8V183.4H634.7L634.9 185.8ZM644.3 197.5V191.5L644.4 190.2L644.3 187.5V185.2H647.5V197.5ZM633.5 185.8 633.4 183.4H647.4V185.8ZM644.9 192Q644.7 192 644.5 192Q644.3 191.9 644.1 191.9Q643.3 191.9 642.6 192.4Q641.9 192.8 641 193.5Q640.4 193.9 639.6 194.4Q638.9 194.8 638 195.1Q637.1 195.4 636 195.4L635.3 195.4V192.5H635.6Q636.4 192.5 637 192.2Q637.6 192 638 191.5Q638.3 190.9 638.3 190.2V190.1Q638.3 189.3 638 188.7Q637.7 188.1 637.1 187.7Q636.6 187.2 635.7 187V185.6L637.5 185.2Q638.6 185.3 639.5 185.8Q640.3 186.4 640.8 187.3Q641.3 188.2 641.3 189.4V189.4Q641.3 190.8 640.5 191.7Q639.8 192.7 638.4 193.3L638.7 192Q639 191.7 639.4 191.5Q639.8 191.2 640.1 191Q641 190.3 641.9 189.7Q642.9 189.1 643.9 189.1Q644.2 189.1 644.5 189.1Q644.7 189.2 645 189.3ZM646.2 184.6H647.5V189.3H646.2ZM646.2 185.8V183.4H649.3L649.4 185.8ZM662 197.5Q659.3 197.5 657.8 196.3Q656.4 195.1 656.4 192.5V184.7H659.6V192.5Q659.6 193.6 660.2 194.2Q660.7 194.7 661.9 194.7Q662.6 194.7 663.1 194.5Q663.6 194.2 664 193.8Q664.2 193.6 664.3 193.3Q664.5 193.1 664.6 192.8Q664.7 192.6 664.7 192.3Q664.7 192.1 664.7 191.8Q664.7 191.2 664.4 190.9Q664 190.6 663.1 190.6Q662.7 190.6 662.3 190.6Q661.8 190.6 661.3 190.6L661.6 188Q662 188 662.5 188Q662.9 187.9 663.4 187.9Q665.6 187.9 666.8 188.9Q668 189.8 668 191.7Q668 192.1 667.9 192.5Q667.9 193 667.8 193.4Q667.6 193.8 667.5 194.2Q667.3 194.6 667.1 194.9Q666.3 196.1 665 196.8Q663.7 197.5 662 197.5ZM654.4 185.8 654.2 183.4H668.9L669.1 185.8ZM658 175.9Q659.8 175.9 661.5 176.3Q663.1 176.8 664.4 177.5L664.7 179.9H664.6Q663.5 179.4 662.5 179.1Q661.5 178.8 660.5 178.6Q659.5 178.5 658.4 178.5Q656.7 178.5 655.6 178.9Q654.6 179.3 654.1 180.2Q653.6 181.1 653.6 182.5V184H650.5V182.4Q650.5 180.2 651.3 178.8Q652.1 177.3 653.8 176.6Q655.5 175.9 658 175.9ZM650.5 197.5V185.1H653.7V197.5ZM648.7 185.8 648.5 183.4H653.5V185.8ZM652.4 184.6H653.7V189.3H652.4ZM652.4 185.8V183.4H655.4L655.6 185.8ZM656.5 178.5Q656.6 178.9 656.8 179.2Q656.9 179.5 657.3 179.6Q657.7 179.8 658.4 179.8L664.6 179.8Q666.3 179.8 667.2 180.4Q668.1 181.1 668.1 182.4Q668.1 182.5 668 182.5Q668 182.6 668 182.7L665.5 183.7L664.7 183.8Q664.9 183.6 665 183.3Q665.1 183 665.1 182.8Q665.1 182.4 664.8 182.2Q664.6 182.1 664.2 182.1L658.4 182.1Q657.2 182.1 656.2 181.8Q655.3 181.5 654.8 180.9Q654.2 180.2 654.1 179.1Z"
        />
      </g>

      <path
        className="hero-gate-ink hero-gate-dash hero-gate-ground-line fill-none"
        pathLength={1}
        d="M600 420H0"
      />
      <path
        className="hero-gate-ink hero-gate-dash hero-gate-ground-line fill-none"
        pathLength={1}
        d="M600 420H1200"
      />

      {/* The five buying steps fly out of the gate: call → visit → price → papers → signboard */}
      <g transform="translate(360 245)">
        <g className="hero-gate-icon hero-gate-icon-phone">
          <g className="hero-gate-ink fill-none">
            <rect
              x="-22"
              y="-32"
              width="32"
              height="60"
              rx="7"
              className="fill-illustration-paper"
            />
            <rect
              x="-17"
              y="-24"
              width="22"
              height="38"
              rx="2"
              strokeWidth={2}
              className="fill-illustration-tower"
            />
            <path d="M-8 21h4M18-12q8 8 0 18M25-20q15 16 0 34" />
          </g>
        </g>
      </g>
      <g transform="translate(422 118)">
        <g className="hero-gate-icon hero-gate-icon-map">
          <g className="hero-gate-ink fill-none">
            <path
              className="fill-illustration-paper"
              d="M-34 12L-12 4L12 14L34 6V32L12 40L-12 30L-34 38Z"
            />
            <path d="M-12 4V30M12 14V40" />
            <path
              className="fill-primary"
              d="M0 20C-14 4-18-6-18-16A18 18 0 0 1 18-16C18-6 14 4 0 20Z"
            />
            <circle cy="-16" r="6.5" className="fill-illustration-paper" />
          </g>
        </g>
      </g>
      <g transform="translate(600 64)">
        <g className="hero-gate-icon hero-gate-icon-price">
          <g className="hero-gate-ink fill-none">
            <path className="fill-primary" d="M-32 0L-2-30H30V2L0 32Z" />
            <circle cx="18" cy="-18" r="5" className="fill-illustration-paper" />
          </g>
          {/* Taka sign */}
          <path
            className="fill-illustration-paper"
            d="M0.3 10.3Q-2.4 10.3 -4 9.1Q-5.6 7.9 -5.6 5.3V-3.1H-1.8V5.2Q-1.8 6.3 -1.2 6.8Q-0.7 7.3 0.3 7.3Q1 7.3 1.5 7Q2 6.8 2.3 6.4Q2.5 6.2 2.7 6Q2.8 5.8 2.9 5.5Q2.9 5.3 2.9 5.1Q2.9 4.6 2.6 4.3Q2.3 4.1 1.5 4.1Q1.1 4.1 0.7 4.1Q0.2 4.2 -0.2 4.2L0 1.3Q0.5 1.3 1 1.3Q1.5 1.2 2 1.2Q4.3 1.2 5.4 2.1Q6.6 3 6.6 4.8Q6.6 5.2 6.5 5.7Q6.4 6.2 6.2 6.7Q6 7.2 5.7 7.7Q5 8.9 3.6 9.6Q2.2 10.3 0.3 10.3ZM-7.3 -0.4 -7.5 -3.3H7.5L7.7 -0.4ZM-5.6 -2.9V-4.3Q-5.6 -4.8 -5.8 -5.1Q-6.1 -5.4 -6.6 -5.4H-7.5L-7.7 -8.3H-6.6Q-4.3 -8.3 -3 -7.3Q-1.8 -6.4 -1.8 -4.3V-2.9Z"
          />
        </g>
      </g>
      <g transform="translate(778 118)">
        <g className="hero-gate-icon hero-gate-icon-deed">
          <g className="hero-gate-ink fill-none">
            <g transform="rotate(-5)">
              <path className="fill-illustration-paper" d="M-24-34H14L24-24V30H-24Z" />
              <path d="M14-34V-24H24M-15-18H8M-15-8H14M-15 2H10" />
            </g>
            <path
              className="fill-illustration-navy"
              strokeWidth={2.2}
              d="M8 24L4 40L12 35L18 42L20 26"
            />
            <circle cx="14" cy="18" r="11" className="fill-primary" />
            <path className="stroke-illustration-paper" d="M9 18l4 4 7-8" />
          </g>
        </g>
      </g>
      {/* Last step: possession handed over, a signboard in the buyer's name goes up on the plot. */}
      <g transform="translate(840 245)">
        <g className="hero-gate-icon hero-gate-icon-signboard">
          <g className="hero-gate-ink fill-none">
            <path className="fill-illustration-grass" d="M-28 38Q0 24 28 38Z" />
            <path d="M-34 38H34" />
            <path strokeWidth={3.2} d="M-15 31V0M15 31V0" />
            <rect
              x="-32"
              y="-34"
              width="64"
              height="36"
              rx="3"
              className="fill-illustration-paper"
            />
            <rect
              x="-27"
              y="-29"
              width="54"
              height="26"
              rx="1.5"
              strokeWidth={2.4}
              className="stroke-primary"
            />
            <rect x="-22" y="-24" width="12" height="12" className="fill-secondary stroke-none" />
            <path strokeWidth={2.4} d="M-5-20H20M-5-12H13" />
          </g>
        </g>
      </g>
    </svg>
  );
}
