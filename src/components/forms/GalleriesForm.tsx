import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Plus, Trash2, Upload, X } from 'lucide-react';

export default function GalleriesForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const galleries = data.galleries || [];

  const addGallery = () => {
    onUpdate({
      galleries: [...galleries, { title: '', images: [] }],
    });
  };

  const removeGallery = (index: number) => {
    const newGalleries = galleries.filter((_, i) => i !== index);
    onUpdate({ galleries: newGalleries });
  };

  const updateGalleryTitle = (index: number, title: string) => {
    const newGalleries = [...galleries];
    newGalleries[index] = { ...newGalleries[index], title };
    onUpdate({ galleries: newGalleries });
  };

  const handleImageUpload = async (galleryIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newGalleries = [...galleries];
    const newImages: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();

      await new Promise((resolve) => {
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          resolve(null);
        };
        reader.readAsDataURL(file);
      });
    }

    newGalleries[galleryIndex].images = [
      ...newGalleries[galleryIndex].images,
      ...newImages,
    ];
    onUpdate({ galleries: newGalleries });
  };

  const removeImage = (galleryIndex: number, imageIndex: number) => {
    const newGalleries = [...galleries];
    newGalleries[galleryIndex].images = newGalleries[galleryIndex].images.filter(
      (_, i) => i !== imageIndex
    );
    onUpdate({ galleries: newGalleries });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-white">Image Galleries</h2>
          <p className="text-sm text-gray-400 mt-1">Create photo galleries to showcase your work</p>
        </div>
        <button
          onClick={addGallery}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors"
        >
          <Plus size={18} />
          Add Gallery
        </button>
      </div>

      {galleries.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No galleries added yet. Click "Add Gallery" to get started.</p>
      ) : (
        <div className="space-y-6">
          {galleries.map((gallery, galleryIndex) => (
            <div
              key={galleryIndex}
              className="p-4 bg-[#0f1419] rounded-lg border border-gray-700 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-white font-medium">Gallery {galleryIndex + 1}</h3>
                <button
                  onClick={() => removeGallery(galleryIndex)}
                  className="p-1 text-red-400 hover:text-red-300"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <input
                type="text"
                value={gallery.title}
                onChange={(e) => updateGalleryTitle(galleryIndex, e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Gallery Title (e.g., 'My Projects', 'Photography')"
              />

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Gallery Images
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageUpload(galleryIndex, e)}
                  className="hidden"
                  id={`gallery-upload-${galleryIndex}`}
                />
                <label
                  htmlFor={`gallery-upload-${galleryIndex}`}
                  className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-700 rounded-lg cursor-pointer hover:border-teal-500 transition-colors"
                >
                  <Upload size={32} className="text-gray-400 mb-2" />
                  <p className="text-sm text-gray-400">
                    Click to upload images (multiple selection supported)
                  </p>
                </label>
              </div>

              {gallery.images.length > 0 && (
                <div className="grid grid-cols-4 gap-3">
                  {gallery.images.map((image, imageIndex) => (
                    <div key={imageIndex} className="relative group">
                      <img
                        src={image}
                        alt={`Gallery ${galleryIndex + 1} - Image ${imageIndex + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => removeImage(galleryIndex, imageIndex)}
                        className="absolute top-1 right-1 p-1 bg-red-600 hover:bg-red-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={14} className="text-white" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
