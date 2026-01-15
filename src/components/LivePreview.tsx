import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Eye, EyeOff } from 'lucide-react';

interface LivePreviewProps {
  data: Partial<PortfolioData>;
  isVisible: boolean;
  onToggle: () => void;
}

export default function LivePreview({ data, isVisible, onToggle }: LivePreviewProps) {
  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-8 right-8 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-full shadow-lg text-white font-medium flex items-center gap-2 z-50 transition-all"
      >
        <Eye size={20} />
        Show Preview
      </button>
    );
  }

  return (
    <div className="fixed top-0 right-0 w-1/3 h-screen bg-[#0a0a0a] border-l border-gray-800 z-40 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        <h3 className="text-white font-semibold">Live Preview</h3>
        <button
          onClick={onToggle}
          className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
        >
          <EyeOff size={20} />
        </button>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="min-h-full">
          {/* Hero Section Preview */}
          <div
            className="relative h-64 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center"
            style={{
              backgroundImage: data.coverImage && typeof data.coverImage === 'string'
                ? `url(${data.coverImage})`
                : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative text-center px-4">
              {data.profileImage && (
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img
                    src={typeof data.profileImage === 'string' ? data.profileImage : ''}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <h1 className="text-3xl font-bold text-white mb-2">
                {data.vcardName || 'Your Name'}
              </h1>
              <p className="text-xl text-white/90">{data.occupation || 'Your Occupation'}</p>
            </div>
          </div>

          {/* Content Sections */}
          <div className="p-6 space-y-6">
            {/* About */}
            {data.description && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">About Me</h2>
                <div
                  className="text-gray-600 prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: data.description }}
                />
              </div>
            )}

            {/* Services */}
            {data.services && data.services.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Services</h2>
                <div className="grid grid-cols-1 gap-3">
                  {data.services.slice(0, 3).map((service, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-1">{service.title}</h3>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  ))}
                  {data.services.length > 3 && (
                    <p className="text-sm text-gray-500">+ {data.services.length - 3} more...</p>
                  )}
                </div>
              </div>
            )}

            {/* Products */}
            {data.products && data.products.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Products</h2>
                <div className="grid grid-cols-2 gap-2">
                  {data.products.slice(0, 4).map((product, index) => (
                    <div key={index} className="p-2 bg-gray-50 rounded-lg border border-gray-200">
                      <h3 className="font-semibold text-sm text-gray-800">{product.name}</h3>
                      {product.price && (
                        <p className="text-xs text-blue-600 font-semibold mt-1">{product.price}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonials */}
            {data.testimonials && data.testimonials.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Testimonials</h2>
                <div className="space-y-2">
                  {data.testimonials.slice(0, 2).map((testimonial, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-700 italic mb-2">"{testimonial.content}"</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-gray-800">{testimonial.name}</p>
                        <div className="flex gap-0.5">
                          {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                            <span key={i} className="text-yellow-400 text-xs">★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Contact</h2>
              <div className="space-y-2 text-sm">
                {data.email && (
                  <p className="text-gray-600">
                    <span className="font-semibold">Email:</span> {data.email}
                  </p>
                )}
                {data.phone && (
                  <p className="text-gray-600">
                    <span className="font-semibold">Phone:</span> {data.phone}
                  </p>
                )}
                {data.location && (
                  <p className="text-gray-600">
                    <span className="font-semibold">Location:</span> {data.location}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-800 bg-[#0f1419]">
        <p className="text-xs text-gray-400 text-center">
          This is a simplified preview. The actual portfolio will be more detailed and fully responsive.
        </p>
      </div>
    </div>
  );
}
