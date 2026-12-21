import { buildInfo } from '../generated/buildInfo';

export const Footer = () => (
    <footer className="w-full p-6 pb-10 text-center">
        <div className="flex flex-col items-center text-center">
            <img
                src="/images/cyberswallow.svg"
                alt="cyberswallow"
                className="mb-3 h-18 w-32 object-contain"
            />
            <p>Version <strong>{`${buildInfo.version}-${buildInfo.commitId}`}</strong> (built <strong>{new Date().toISOString().slice(0, 7)}</strong>)</p>
            <p>Copyright © 2026 Alex Yuan. All rights reserved.</p>
            <p>Hosted by ProjektAcceltra Computing Infrastructure</p>
        </div>
    </footer>
);