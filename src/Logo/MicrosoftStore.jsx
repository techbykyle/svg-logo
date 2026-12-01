import React from 'react'

const MicrosoftStore = ({ fill = {}, w = 45, h = 45, title = 'Microsoft Store', idPrefix = 'svg-logo-microsoft-store' }) => (
    <svg
        style={fill}
        role="img"
        viewBox="0 0 48 49"
        xmlns="http://www.w3.org/2000/svg"
        width={w}
        height={h}
        preserveAspectRatio="xMidYMid meet">
        <title>{title}</title>
        <g fill="none" clipPath={`url(#${idPrefix}-canvas-clip)`}>
            <g clipPath={`url(#${idPrefix}-artwork-clip)`}>
                <path d="M1 9.28516C1 8.18059 1.89543 7.28516 3 7.28516H45C46.1046 7.28516 47 8.18059 47 9.28516V39.2852C47 44.2557 42.9706 48.2852 38 48.2852H10C5.02944 48.2852 1 44.2557 1 39.2852V9.28516Z" fill={`url(#${idPrefix}-bag-gradient)`} />
                <mask id={`${idPrefix}-bag-mask`} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="1" y="7" width="46" height="42">
                    <path d="M1 9.28516C1 8.18059 1.89543 7.28516 3 7.28516H45C46.1046 7.28516 47 8.18059 47 9.28516V39.2852C47 44.2557 42.9706 48.2852 38 48.2852H10C5.02944 48.2852 1 44.2557 1 39.2852V9.28516Z" fill={`url(#${idPrefix}-bag-mask-gradient)`} />
                </mask>
                <g mask={`url(#${idPrefix}-bag-mask)`}>
                    <g filter={`url(#${idPrefix}-handle-shadow)`}>
                        <path d="M12 9.28516V2.28516H36V9.28516" stroke={`url(#${idPrefix}-handle-shadow-gradient)`} strokeWidth="4" strokeLinecap="round" />
                    </g>
                </g>
                <g filter={`url(#${idPrefix}-logo-shadow)`}>
                    <path d="M23 17.2852H14V26.2852H23V17.2852Z" fill="#F25022" />
                    <path d="M34 17.2852H25V26.2852H34V17.2852Z" fill="#7FBA00" />
                    <path d="M34 28.2852H25V37.2852H34V28.2852Z" fill="#FFB900" />
                    <path d="M23 28.2852H14V37.2852H23V28.2852Z" fill="#00A4EF" />
                </g>
                <path d="M12 9.28516V4.28516C12 3.18059 12.8954 2.28516 14 2.28516H34C35.1046 2.28516 36 3.18059 36 4.28516V9.28516" stroke={`url(#${idPrefix}-handle-gradient)`} strokeWidth="4" strokeLinecap="round" />
                <rect x="14" y="0.285156" width="20" height="4" fill={`url(#${idPrefix}-handle-top-gradient)`} />
                <mask id={`${idPrefix}-handle-mask`} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="14" y="0" width="20" height="5">
                    <rect x="14" y="0.285156" width="20" height="4" fill={`url(#${idPrefix}-handle-mask-gradient)`} />
                </mask>
                <g mask={`url(#${idPrefix}-handle-mask)`}>
                    <g filter={`url(#${idPrefix}-handle-top-shadow)`}>
                    </g>
                </g>
            </g>
        </g>
        <defs>
            <filter id={`${idPrefix}-handle-shadow`} x="7" y="-1.71484" width="34" height="17" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="0.5" />
                <feGaussianBlur stdDeviation="0.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1305_42080" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="1.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
                <feBlend mode="normal" in2="effect1_dropShadow_1305_42080" result="effect2_dropShadow_1305_42080" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_1305_42080" result="shape" />
            </filter>
            <filter id={`${idPrefix}-logo-shadow`} x="11" y="14.2852" width="26" height="26" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset />
                <feGaussianBlur stdDeviation="0.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1305_42080" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset />
                <feGaussianBlur stdDeviation="1.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.7 0" />
                <feBlend mode="normal" in2="effect1_dropShadow_1305_42080" result="effect2_dropShadow_1305_42080" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_1305_42080" result="shape" />
            </filter>
            <filter id={`${idPrefix}-handle-top-shadow`} x="7" y="-4.71484" width="34" height="16" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="-2" />
                <feGaussianBlur stdDeviation="0.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1305_42080" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="-2" />
                <feGaussianBlur stdDeviation="1.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
                <feBlend mode="normal" in2="effect1_dropShadow_1305_42080" result="effect2_dropShadow_1305_42080" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_1305_42080" result="shape" />
            </filter>
            <linearGradient id={`${idPrefix}-bag-gradient`} x1="11.4545" y1="1.22834" x2="21.5429" y2="46.5031" gradientUnits="userSpaceOnUse">
                <stop offset="0.270833" stopColor="white" />
                <stop offset="1" stopColor="#DFDFDF" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-bag-mask-gradient`} x1="24" y1="7.28516" x2="33.2398" y2="49.6153" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0078D4" />
                <stop offset="1" stopColor="#114A8B" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-handle-shadow-gradient`} x1="24" y1="2.28516" x2="24.5381" y2="9.81815" gradientUnits="userSpaceOnUse">
                <stop stopColor="#28AFEA" />
                <stop offset="1" stopColor="#0078D4" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-handle-gradient`} x1="24" y1="2.28516" x2="24.3959" y2="8.75072" gradientUnits="userSpaceOnUse">
                <stop stopColor="#30DAFF" />
                <stop offset="1" stopColor="#0094D4" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-handle-top-gradient`} x1="22.8889" y1="0.285156" x2="22.8889" y2="4.28516" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22BCFF" />
                <stop offset="1" stopColor="#0088F0" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-handle-mask-gradient`} x1="22.8889" y1="0.285156" x2="22.8889" y2="4.28516" gradientUnits="userSpaceOnUse">
                <stop stopColor="#28AFEA" />
                <stop offset="1" stopColor="#3CCBF4" />
            </linearGradient>
            <clipPath id={`${idPrefix}-canvas-clip`}>
                <rect width="48" height="48" fill="white" transform="translate(0 0.285156)" />
            </clipPath>
            <clipPath id={`${idPrefix}-artwork-clip`}>
                <rect width="48" height="48" fill="white" transform="translate(0 0.285156)" />
            </clipPath>
        </defs>
    </svg>
)

export default MicrosoftStore
