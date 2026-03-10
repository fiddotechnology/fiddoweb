/**
 * Shared section background: gradient, blur circles (brand), grid + favicon pattern.
 * Professional depth without overwhelming content.
 */
const SectionBackground = () => (
  <>
    {/* Base gradient */}
    <div
      className="absolute inset-0 dark:opacity-0"
      style={{
        background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 45%, #e8eef4 100%)',
      }}
      aria-hidden
    />
    <div
      className="absolute inset-0 opacity-0 dark:opacity-100 bg-gray-900"
      aria-hidden
    />

    {/* Blur circles – FIDDO blue & cyan, visible but soft */}
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden
    >
      <div
        className="absolute -top-[15%] -left-[5%] w-[70vmax] h-[70vmax] rounded-full opacity-[0.18] dark:opacity-[0.12] blur-[100px]"
        style={{ background: 'radial-gradient(circle closest-side, #0A4DA2 0%, transparent 65%)' }}
      />
      <div
        className="absolute top-[15%] -right-[10%] w-[55vmax] h-[55vmax] rounded-full opacity-[0.14] dark:opacity-[0.09] blur-[100px]"
        style={{ background: 'radial-gradient(circle closest-side, #06b6d4 0%, transparent 65%)' }}
      />
      <div
        className="absolute top-[55%] -left-[8%] w-[45vmax] h-[45vmax] rounded-full opacity-[0.12] dark:opacity-[0.08] blur-[80px]"
        style={{ background: 'radial-gradient(circle closest-side, #0A4DA2 0%, transparent 65%)' }}
      />
      <div
        className="absolute -bottom-[10%] right-[10%] w-[50vmax] h-[50vmax] rounded-full opacity-[0.15] dark:opacity-[0.10] blur-[90px]"
        style={{ background: 'radial-gradient(circle closest-side, #06b6d4 0%, transparent 65%)' }}
      />
      <div
        className="absolute top-[40%] left-[35%] w-[30vmax] h-[30vmax] rounded-full opacity-[0.08] dark:opacity-[0.05] blur-[60px]"
        style={{ background: 'radial-gradient(circle closest-side, #0A4DA2 0%, transparent 65%)' }}
      />
    </div>

    {/* Subtle grid – brand blue */}
    <div
      className="absolute inset-0 opacity-[0.09] dark:opacity-[0.11]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20h40M20 0v40' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
        backgroundSize: '40px 40px',
      }}
      aria-hidden
    />

    {/* Logo pattern – favicon repeat */}
    <div
      className="absolute inset-0 opacity-[0.11] dark:opacity-[0.12]"
      style={{
        backgroundImage: 'url("/favicon.png")',
        backgroundRepeat: 'repeat',
        backgroundSize: '100px 100px',
      }}
      aria-hidden
    />
  </>
);

export default SectionBackground;
