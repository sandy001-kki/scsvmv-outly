import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-4">
      <Image
        src="https://www.kanchiuniv.ac.in/assets/images/logo.png"
        alt="SCSVMV Logo"
        width={60}
        height={60}
        className="rounded-full"
      />
      <div className="flex flex-col">
        <span className="text-lg font-semibold leading-tight">
          Sri Chandrasekharendra Saraswathi
        </span>
        <span className="text-lg font-semibold leading-tight">
          Viswa Mahavidyalaya
        </span>
      </div>
    </div>
  );
}
