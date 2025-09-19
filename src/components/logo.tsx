import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Image
        src="https://www.kanchiuniv.ac.in/assets/images/logo-inner.png"
        alt="SCSVMV Logo"
        width={40}
        height={40}
        className="rounded-full"
      />
      <div className="flex flex-col">
        <span className="text-sm font-semibold leading-tight">
          Sri Chandrasekharendra Saraswathi
        </span>
        <span className="text-sm font-semibold leading-tight">
          Viswa Mahavidyalaya
        </span>
      </div>
    </div>
  );
}
