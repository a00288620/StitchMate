import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { getDesignSuggestions } from '../services/aiService';

const fabricOptions = ['Cotton', 'Silk', 'Linen', 'Denim', 'Wool', 'Other'];
const occasionOptions = ['Casual', 'Office', 'Wedding', 'Festival', 'Party'];
const genderOptions = ['Male', 'Female', 'Unisex'];
const styleOptions = ['Traditional', 'Western', 'Fusion', 'Minimalist'];
const designImages = {
  'Classic A-Line Kurta': 'https://images.unsplash.com/photo-1583391733981-8498408ee4b6?w=400&h=300&fit=crop',
  'Palazzo Co-ord Set': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=300&fit=crop',
  'Shirt Dress': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop',
  'Gathered Skirt & Top': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=300&fit=crop',
  'Straight Pants Suit': 'https://images.unsplash.com/photo-1594938298603-c8148c4b4d9d?w=400&h=300&fit=crop',
  'Wrap Dress': 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=300&fit=crop',
  'Anarkali Suit': 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=300&fit=crop',
  'Lehenga Choli': 'https://images.unsplash.com/photo-1617627143233-2b18ce05bac1?w=400&h=300&fit=crop',
  'Sharara Set': 'https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=400&h=300&fit=crop',
  'Saree Blouse': 'https://images.unsplash.com/photo-1610189352649-c1a6a609eb57?w=400&h=300&fit=crop',
  'Palazzo Suit': 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=300&fit=crop',
  'Jacket Lehenga': 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=300&fit=crop',
  'Silk Kurta': 'https://images.unsplash.com/photo-1602620785853-c548f5c45be2?w=400&h=300&fit=crop',
  'Silk Lehenga': 'https://images.unsplash.com/photo-1614886137099-4de72bce0041?w=400&h=300&fit=crop',
  'Banarasi Saree Blouse': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=300&fit=crop'
};

function getMockDesigns(fabric, occasion, gender, style) {
  const designs = {
    Cotton: {
      Casual: [
        { name: 'Classic A-Line Kurta',
          description: 'Elegant straight cut kurta with subtle embroidery at neckline, perfect for daily wear',
          fabricNeeded: '2.5 meters',
          costRange: '₹600-₹900',
          stitchingTime: '3-4 days',
          occasionTag: 'Casual',
          imageQuery: 'indian+cotton+kurta+women' },
        { name: 'Palazzo Co-ord Set',
          description: 'Flowy palazzo pants paired with a short kurti, modern and comfortable',
          fabricNeeded: '3 meters',
          costRange: '₹800-₹1200',
          stitchingTime: '4-5 days',
          occasionTag: 'Casual',
          imageQuery: 'palazzo+set+indian' },
        { name: 'Shirt Dress',
          description: 'Relaxed cotton shirt dress with belt, minimalist and chic',
          fabricNeeded: '2 meters',
          costRange: '₹500-₹800',
          stitchingTime: '2-3 days',
          occasionTag: 'Casual',
          imageQuery: 'cotton+shirt+dress+indian' },
        { name: 'Gathered Skirt & Top',
          description: 'Flared gathered skirt with matching crop top, playful and feminine',
          fabricNeeded: '3.5 meters',
          costRange: '₹700-₹1000',
          stitchingTime: '3-4 days',
          occasionTag: 'Casual',
          imageQuery: 'cotton+skirt+top+indian+women' },
        { name: 'Straight Pants Suit',
          description: 'Tailored straight pants with long jacket, smart casual look',
          fabricNeeded: '4 meters',
          costRange: '₹1200-₹1800',
          stitchingTime: '5-6 days',
          occasionTag: 'Casual',
          imageQuery: 'indian+women+suit+cotton' },
        { name: 'Wrap Dress',
          description: 'Classic wrap style dress with tie waist, flattering on all body types',
          fabricNeeded: '2.5 meters',
          costRange: '₹600-₹900',
          stitchingTime: '3-4 days',
          occasionTag: 'Casual',
          imageQuery: 'wrap+dress+indian+cotton' }
      ],
      Wedding: [
        { name: 'Anarkali Suit',
          description: 'Floor-length anarkali with flared bottom and churidar, perfect for celebrations',
          fabricNeeded: '5 meters',
          costRange: '₹2000-₹3500',
          stitchingTime: '7-10 days',
          occasionTag: 'Wedding',
          imageQuery: 'anarkali+suit+wedding+indian' },
        { name: 'Lehenga Choli',
          description: 'Traditional lehenga with embroidered choli and dupatta, bridal elegance',
          fabricNeeded: '8 meters',
          costRange: '₹4000-₹8000',
          stitchingTime: '10-15 days',
          occasionTag: 'Wedding',
          imageQuery: 'lehenga+choli+wedding+indian' },
        { name: 'Sharara Set',
          description: 'Wide-leg sharara pants with embroidered kurti, Indo-western fusion',
          fabricNeeded: '5 meters',
          costRange: '₹2500-₹4000',
          stitchingTime: '7-9 days',
          occasionTag: 'Wedding',
          imageQuery: 'sharara+set+indian+wedding' },
        { name: 'Saree Blouse',
          description: 'Designer blouse with intricate embroidery, to pair with your saree',
          fabricNeeded: '1 meter',
          costRange: '₹800-₹1500',
          stitchingTime: '4-5 days',
          occasionTag: 'Wedding',
          imageQuery: 'designer+blouse+indian+wedding' },
        { name: 'Palazzo Suit',
          description: 'Elegant palazzo pants with long kurta and dupatta, graceful and comfortable',
          fabricNeeded: '6 meters',
          costRange: '₹1800-₹3000',
          stitchingTime: '6-8 days',
          occasionTag: 'Wedding',
          imageQuery: 'palazzo+suit+wedding+indian' },
        { name: 'Jacket Lehenga',
          description: 'Modern lehenga with indo-western jacket top, contemporary bridal wear',
          fabricNeeded: '7 meters',
          costRange: '₹3500-₹6000',
          stitchingTime: '10-12 days',
          occasionTag: 'Wedding',
          imageQuery: 'jacket+lehenga+indo+western+bridal' }
      ]
    },
    Silk: {
      Wedding: [
        { name: 'Banarasi Saree Blouse',
          description: 'Richly embroidered silk blouse with zari work, perfect for Banarasi sarees',
          fabricNeeded: '1 meter',
          costRange: '₹1500-₹2500',
          stitchingTime: '5-7 days',
          occasionTag: 'Wedding',
          imageQuery: 'silk+blouse+banarasi+indian' },
        { name: 'Silk Lehenga',
          description: 'Heavy silk lehenga with gold zari border, traditional and luxurious',
          fabricNeeded: '8 meters',
          costRange: '₹6000-₹12000',
          stitchingTime: '12-15 days',
          occasionTag: 'Wedding',
          imageQuery: 'silk+lehenga+wedding+indian+bridal' },
        { name: 'Kanjivaram Saree Blouse',
          description: 'Traditional Kanjivaram style blouse with temple border design',
          fabricNeeded: '1 meter',
          costRange: '₹1200-₹2000',
          stitchingTime: '4-6 days',
          occasionTag: 'Wedding',
          imageQuery: 'kanjivaram+silk+blouse+south+indian' },
        { name: 'Silk Anarkali',
          description: 'Floor-sweeping silk anarkali with embroidered yoke and flared skirt',
          fabricNeeded: '5 meters',
          costRange: '₹3000-₹5000',
          stitchingTime: '8-10 days',
          occasionTag: 'Wedding',
          imageQuery: 'silk+anarkali+indian+wedding' },
        { name: 'Silk Saree Jacket',
          description: 'Indo-western jacket to pair with your saree, contemporary elegance',
          fabricNeeded: '2 meters',
          costRange: '₹2000-₹3500',
          stitchingTime: '5-7 days',
          occasionTag: 'Wedding',
          imageQuery: 'silk+jacket+saree+indo+western' },
        { name: 'Silk Palazzo Set',
          description: 'Flowing silk palazzo with embroidered top, graceful and modern',
          fabricNeeded: '4 meters',
          costRange: '₹2500-₹4000',
          stitchingTime: '6-8 days',
          occasionTag: 'Wedding',
          imageQuery: 'silk+palazzo+indian+women+wedding' }
      ],
      Casual: [
        { name: 'Silk Kurta',
          description: 'Light silk straight kurta with subtle print, elegant everyday wear',
          fabricNeeded: '2.5 meters',
          costRange: '₹1000-₹1500',
          stitchingTime: '3-4 days',
          occasionTag: 'Casual',
          imageQuery: 'silk+kurta+women+indian' },
        { name: 'Silk Shift Dress',
          description: 'Simple A-line silk dress, minimalist and sophisticated',
          fabricNeeded: '2 meters',
          costRange: '₹800-₹1200',
          stitchingTime: '3-4 days',
          occasionTag: 'Casual',
          imageQuery: 'silk+shift+dress+women' },
        { name: 'Silk Palazzo',
          description: 'Wide-leg silk palazzo pants, fluid and comfortable',
          fabricNeeded: '2.5 meters',
          costRange: '₹700-₹1000',
          stitchingTime: '2-3 days',
          occasionTag: 'Casual',
          imageQuery: 'silk+palazzo+pants+women' },
        { name: 'Silk Blouse & Skirt',
          description: 'Silk midi skirt with matching blouse, polished casual look',
          fabricNeeded: '3 meters',
          costRange: '₹1200-₹1800',
          stitchingTime: '4-5 days',
          occasionTag: 'Casual',
          imageQuery: 'silk+skirt+blouse+women+indian' },
        { name: 'Silk Jacket',
          description: 'Light silk jacket for layering, adds elegance to any outfit',
          fabricNeeded: '2 meters',
          costRange: '₹1000-₹1500',
          stitchingTime: '3-4 days',
          occasionTag: 'Casual',
          imageQuery: 'silk+jacket+women+indian' },
        { name: 'Silk Wrap Top',
          description: 'Draped wrap-style top in silk, versatile and feminine',
          fabricNeeded: '1.5 meters',
          costRange: '₹600-₹900',
          stitchingTime: '2-3 days',
          occasionTag: 'Casual',
          imageQuery: 'silk+wrap+top+women' }
      ]
    }
  };

  const fabricDesigns = designs[fabric] || designs['Cotton'];
  const occasionDesigns = fabricDesigns[occasion] || fabricDesigns['Casual'] || designs['Cotton']['Casual'];

  return occasionDesigns;
}

export default function Designs() {
  const [fabricType, setFabricType] = useState('Cotton');
  const [occasion, setOccasion] = useState('Casual');
  const [gender, setGender] = useState('Unisex');
  const [style, setStyle] = useState('Traditional');
  const [photoPreview, setPhotoPreview] = useState(null);
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFindTailors = (design) => {
    navigate(`/search?garment=${design.name}&occasion=${design.occasionTag}`);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setDesigns([]);

    const token = process.env.REACT_APP_GITHUB_TOKEN;
    let result = null;

    if (token) {
      try {
        result = await getDesignSuggestions(
          fabricType,
          occasion,
          gender,
          style
        );
      } catch (err) {
        result = null;
      }
    }

    if (!Array.isArray(result) || result.length < 6) {
      result = getMockDesigns(fabricType, occasion, gender, style);
    }

    const enriched = result.slice(0, 6).map((design, index) => {
      const defaultName = `Design ${index + 1}`;
      const imageQuery = design.imageQuery || `${design.name || defaultName}`;
      return {
        name: design.name || defaultName,
        description:
          design.description || 'Premium stitching idea created for your selection.',
        fabricNeeded: design.fabricNeeded || '2.5 meters',
        costRange: design.costRange || '₹800-₹1200',
        stitchingTime: design.stitchingTime || '3-4 days',
        occasionTag: design.occasionTag || occasion,
        imageQuery,
        imageUrl: designImages[design.name] || designImages['Classic A-Line Kurta']
      };
    });

    setDesigns(enriched);
    setLoading(false);
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-28">
      <div className="p-5 pt-6">
        <h1 className="text-3xl font-bold text-[#3E1F00]">Design ideas</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#7B6242]">
          Tell us about your fabric — AI suggests 6 designs to stitch.
        </p>

        <div
          className="mt-6 rounded-[28px] border border-dashed border-[#CDBA95] bg-white p-5 text-center shadow-lg"
          onClick={() => fileInputRef.current?.click()}
          style={{ cursor: 'pointer' }}
        >
          {photoPreview ? (
            <img
              src={photoPreview}
              alt="Fabric preview"
              className="mx-auto h-40 w-full max-w-xs rounded-3xl object-cover"
            />
          ) : (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFF2E2] text-3xl text-[#8B5F33]">
                🖼️
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[#3E1F00]">
                Upload fabric photo
              </h2>
              <p className="mt-2 text-sm text-[#7B6242]">JPG or PNG (optional)</p>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#3E1F00]">Fabric type</p>
              <p className="text-sm text-[#7B6242]">{fabricType}</p>
            </div>
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {fabricOptions.map((option) => {
                const selected = option === fabricType;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFabricType(option)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                      selected
                        ? 'bg-[#3E1F00] text-white'
                        : 'bg-white text-[#3E1F00] border border-[#D6B18B]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#3E1F00]">Occasion</p>
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {occasionOptions.map((option) => {
                const selected = option === occasion;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setOccasion(option)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                      selected
                        ? 'bg-[#3E1F00] text-white'
                        : 'bg-white text-[#3E1F00] border border-[#D6B18B]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#3E1F00]">Gender</p>
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {genderOptions.map((option) => {
                const selected = option === gender;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setGender(option)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                      selected
                        ? 'bg-[#3E1F00] text-white'
                        : 'bg-white text-[#3E1F00] border border-[#D6B18B]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#3E1F00]">Style</p>
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {styleOptions.map((option) => {
                const selected = option === style;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStyle(option)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                      selected
                        ? 'bg-[#3E1F00] text-white'
                        : 'bg-white text-[#3E1F00] border border-[#D6B18B]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          className="mt-8 w-full rounded-3xl bg-[#3E1F00] py-4 text-base font-semibold text-white shadow-lg"
        >
          Suggest designs →
        </button>

        {loading && (
          <div className="mt-6 flex items-center justify-center gap-3 text-[#3E1F00]">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#D4AF37] border-t-transparent" />
            <span className="font-semibold">Creating design ideas...</span>
          </div>
        )}


        {designs.length > 0 ? (
          <div className="mt-8 space-y-5 pb-24">
            {designs.map((design, index) => {
              const imgSrc = designImages[design.name] || designImages['Classic A-Line Kurta'];

              return (
                <div
                  key={`${design.name}-${index}`}
                  className="overflow-hidden rounded-[32px] bg-white shadow-xl"
                >
                  <div className="relative h-[200px] overflow-hidden bg-gradient-to-br from-[#EAD8C8] via-[#D8BFA3] to-[#B58C62]">
                    <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
                      <span className="text-base font-semibold text-[#4A2A0B]">
                        {design.name}
                      </span>
                    </div>
                    <img
                      src={imgSrc}
                      alt={design.name}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        borderRadius: '12px 12px 0 0',
                        display: 'block'
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        e.target.parentElement.style.background = 'linear-gradient(135deg, #D4AF37, #3E1F00)';
                      }}
                    />
                  </div>
                <div className="p-5">
                  <span className="inline-flex rounded-full bg-[#8B5F33] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-white">
                    {design.occasionTag || occasion}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold text-[#5C3110]">{design.name}</h2>
                  <p className="mt-3 max-h-[3rem] overflow-hidden text-sm leading-6 text-[#6B5F4B]">
                    {design.description}
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#E8D7B8] bg-[#FFFAF3] px-3 py-3 text-sm text-[#7A5E3F]">
                      📐 {design.fabricNeeded}
                    </div>
                    <div className="rounded-2xl border border-[#E8D7B8] bg-[#FFFAF3] px-3 py-3 text-sm text-[#7A5E3F]">
                      💰 {design.costRange}
                    </div>
                    <div className="rounded-2xl border border-[#E8D7B8] bg-[#FFFAF3] px-3 py-3 text-sm text-[#7A5E3F]">
                      ⏱ {design.stitchingTime}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleFindTailors(design)}
                    className="mt-5 w-full rounded-3xl bg-[#D4AF37] py-3 text-sm font-semibold text-[#3E1F00] shadow-sm"
                  >
                    Find Tailors →
                  </button>
                </div>
              </div>
              );
            })}
          </div>
        ) : !loading ? (
          <div className="mt-8 rounded-[28px] border border-dashed border-[#D6B18B] bg-white/80 p-7 text-center shadow-sm">
            <p className="text-sm text-[#7B6242]">
              Upload your fabric details and tap "Suggest designs →" to see premium stitching ideas.
            </p>
          </div>
        ) : null}
      </div>

      <BottomNav />
    </div>
  );
}
