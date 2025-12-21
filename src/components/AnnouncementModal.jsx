import React, { useState, useEffect } from 'react';

export default function AnnouncementModal() {
    const [isVisible, setIsVisible] = useState(true);
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
        // 5秒後自動關閉
        const timer = setTimeout(() => {
            setIsClosing(true);
            // 等待動畫完成後才真正移除
            setTimeout(() => {
                setIsVisible(false);
            }, 500);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div 
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-95 transition-opacity duration-500 ${
                isClosing ? 'opacity-0' : 'opacity-100 animate-fadeIn'
            }`}
        >
            <div className="relative w-full h-full flex items-center justify-center p-4 md:p-8">
                <div 
                    className={`max-w-4xl w-full text-center space-y-6 md:space-y-8 transition-transform duration-500 ${
                        isClosing ? 'transform translate-y-4 opacity-0' : 'animate-slideUp'
                    }`}
                >
                    {/* 主標題 */}
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-wide">
                        重要公告
                    </h2>
                    
                    {/* 主要訊息 */}
                    <div className="space-y-4 md:space-y-6">
                        <p className="text-lg md:text-2xl lg:text-3xl text-white leading-relaxed font-medium px-4">
                            商品已全數售罄，服務暫時中止。
                        </p>
                        <p className="text-base md:text-xl lg:text-2xl text-gray-300 leading-relaxed px-4">
                            由衷感謝您長久以來的支持與厚愛。
                        </p>
                    </div>

                    {/* 分隔線 */}
                    <div className="w-16 md:w-24 h-0.5 bg-white mx-auto my-6 md:my-8"></div>

                    {/* 公司資訊 */}
                    <p className="text-sm md:text-base lg:text-xl text-gray-400 leading-relaxed px-4">
                        本網站現為太盛昌資訊服務有限公司<br className="md:hidden" />專屬展示平台
                    </p>

                    {/* 倒數提示 */}
                    <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2">
                        <p className="text-xs md:text-sm text-gray-500 animate-pulse">
                            視窗將於 5 秒後自動關閉
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

