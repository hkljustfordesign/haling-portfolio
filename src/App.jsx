import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Upload,
  Edit3,
  X,
  BookOpen,
  Layers,
  Grid,
  Camera,
  Image as ImageIcon,
  RotateCcw,
  Award,
  MapPin,
  Search,
  Check,
  Compass
} from 'lucide-react';

// ============================================================================
// UTILITY: Safe Fallback Image Component
// ============================================================================
function SafeImage({ src, alt, className = '', style = {}, label = 'ARCHIVE' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#E5E6E4] text-[#6E6E6A] ${className}`}
        style={style}
      >
        <Compass className="mb-1.5 h-4 w-4 opacity-50" strokeWidth={1.25} />
        <span className="font-mono text-[9px] tracking-[0.18em] uppercase">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || label}
      className={className}
      style={style}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}

// ============================================================================
// UTILITY: Persistent localStorage State Hook
// ============================================================================
function usePersistentState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('localStorage read failed:', key, e);
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage write failed:', key, e);
    }
  }, [key, state]);

  return [state, setState];
}

// ============================================================================
// SEED DATA (Minimalist Cool-Gray Architectural Monograph Palette)
// ============================================================================
const STORAGE_KEYS = {
  profile: 'hkl_mono_profile_v2',
  arch: 'hkl_mono_arch_v2',
  interior: 'hkl_mono_interior_v2',
  books: 'hkl_mono_books_v2',
  timeline: 'hkl_mono_timeline_v2'
};

const INITIAL_PROFILE = {
  nameEn: 'Hsieh Kun-Lin',
  nameZh: '謝昆霖',
  role: 'Architect & Project Manager, KHD Architects',
  location: 'Taipei, Taiwan',
  education: 'B.Arch, National Cheng Kung University',
  camera: 'Nikon Z30 · Cool-tone Architectural Photography',
  instagram: '@kl_xie',
  email: 'kunlin.hsieh@example.com',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80',
  philosophy:
    'Focused on structural clarity, restrained negative space, and cool-toned materiality across residential, civic, and interior works.'
};

const INITIAL_ARCH_PROJECTS = [
  {
    id: 'arch-01',
    index: '01',
    title: 'Qingtian Courtyard Residence',
    titleZh: '青田光庭住宅',
    year: '2026',
    typology: 'Residential',
    location: 'Da’an, Taipei',
    area: '1,420 m²',
    role: 'Project Architect',
    status: 'Under Construction',
    folderColor: '#EAEAE6',
    tabTop: '6%',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'as-1',
        layout: 'split',
        title: 'Design Concept',
        subtitle: 'Recessed light wells and quiet concrete planes.',
        body: 'Situated along the tree-lined lanes of Qingtian Street, the massing steps back to soften street-level presence. A double-height south courtyard filters harsh sunlight through vertical aluminum louvers, creating calm interior shadows throughout the day.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80'
      },
      {
        id: 'as-2',
        layout: 'dual',
        title: 'Elevation & Shadow Study',
        subtitle: 'Proportional dialogue between stone and steel.',
        body: 'Left: Primary south aperture cadence. Right: Afternoon shadow geometry across architectural concrete.',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        image2: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'as-3',
        layout: 'specs',
        title: 'Specification Sheet',
        subtitle: 'Technical parameters & project scope.',
        specs: [
          { label: 'Location', value: 'Da’an District, Taipei' },
          { label: 'Site Area', value: '386 m²' },
          { label: 'Gross Floor Area', value: '1,420 m² (B2–7F)' },
          { label: 'Structure', value: 'Architectural Concrete (RC)' },
          { label: 'Role', value: 'Lead Architect / Site Supervision' },
          { label: 'Completion', value: '2026' }
        ]
      }
    ]
  },
  {
    id: 'arch-02',
    index: '02',
    title: 'Tamsui Waterfront Pavilion',
    titleZh: '淡水河岸美術館競圖',
    year: '2025',
    typology: 'Cultural',
    location: 'Tamsui, New Taipei',
    area: '3,850 m²',
    role: 'Competition Lead',
    status: 'Shortlisted',
    folderColor: '#E1E2E0',
    tabTop: '20%',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'as-21',
        layout: 'full',
        title: 'Horizontal Horizon',
        subtitle: 'Three low-slung volumes echoing the estuary waterline.',
        body: 'Deep cantilevered eaves protect the galleries from western glare while framing uninterrupted views of Guanyin Mountain.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80'
      },
      {
        id: 'as-22',
        layout: 'split',
        title: 'Spatial Sequence',
        subtitle: 'Transition from promenade to quiet gallery.',
        body: 'Visitors ascend a shallow concrete ramp beneath a compressed soffit before emerging into the softly daylit central atrium.',
        image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80'
      }
    ]
  },
  {
    id: 'arch-03',
    index: '03',
    title: 'Songshan Monolith HQ',
    titleZh: '松菸冷灰辦公總部',
    year: '2025',
    typology: 'Commercial',
    location: 'Xinyi, Taipei',
    area: '2,600 m²',
    role: 'Project Manager',
    status: 'Completed',
    folderColor: '#D5D8DA',
    tabTop: '34%',
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'as-31',
        layout: 'split',
        title: 'Structural Clarity',
        subtitle: 'Modular precast panels and ultra-clear glazing.',
        body: 'All mechanical services are concealed within deep structural beams and double-skin facades, maintaining an uncluttered exterior expression.',
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1400&q=80'
      },
      {
        id: 'as-32',
        layout: 'dual',
        title: 'Lobby & Interior Rhythm',
        subtitle: 'Continuous granite floor plane extending outdoors.',
        body: 'Restrained lighting and monochrome millwork reinforce the corporate identity.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
        image2: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80'
      }
    ]
  },
  {
    id: 'arch-04',
    index: '04',
    title: 'Yangmingshan Mist Villa',
    titleZh: '陽明山霧屋別墅',
    year: '2024',
    typology: 'Private Villa',
    location: 'Shilin, Taipei',
    area: '640 m²',
    role: 'Design & Supervision',
    status: 'Completed',
    folderColor: '#C7CCD0',
    tabTop: '48%',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'as-41',
        layout: 'full',
        title: 'Living with Fog',
        subtitle: 'Local andesite stone and weathered timber nestled in the ridge.',
        body: 'Designed to embrace Taipei’s misty mountain climate with covered stone verandas and generous glazing.',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80'
      }
    ]
  },
  {
    id: 'arch-05',
    index: '05',
    title: 'Nangang Vertical Library',
    titleZh: '南港垂直圖書館',
    year: '2023',
    typology: 'Civic',
    location: 'Nangang, Taipei',
    area: '4,100 m²',
    role: 'Detail Design',
    status: 'Proposal',
    folderColor: '#B8BFC5',
    tabTop: '62%',
    coverImage: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'as-51',
        layout: 'split',
        title: 'Stacked Reading Terraces',
        subtitle: 'A central light shaft unites six stepped reading floors.',
        body: 'Transforming the traditional closed archive into a permeable vertical living room for the neighborhood.',
        image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80'
      }
    ]
  }
];

const INITIAL_INTERIOR_PROJECTS = [
  {
    id: 'int-01',
    index: '01',
    title: 'Minsheng Timber Tea Room',
    titleZh: '民生社區暗木茶室',
    year: '2026',
    typology: 'Hospitality',
    location: 'Songshan, Taipei',
    area: '115 m²',
    role: 'Interior & Lighting',
    status: 'Completed',
    folderColor: '#EAEAE6',
    tabLeft: '4%',
    materials: 'Smoked Walnut · Mineral Plaster · Brushed Steel',
    coverImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'is-1',
        layout: 'split',
        title: 'Quiet Timber & Shadow',
        subtitle: 'Low ambient illumination highlighting tactile tea ware.',
        body: 'Enveloped in dark walnut and hand-troweled gray plaster to mute the rhythm of the surrounding city.',
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80'
      },
      {
        id: 'is-2',
        layout: 'dual',
        title: 'Material Palette',
        subtitle: 'Stone counter balanced by warm timber grain.',
        body: 'Honest surfaces left matte to absorb natural light.',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
        image2: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
      }
    ]
  },
  {
    id: 'int-02',
    index: '02',
    title: 'Dunnan Slate Apartment',
    titleZh: '敦南灰藍極簡寓所',
    year: '2025',
    typology: 'Residence',
    location: 'Da’an, Taipei',
    area: '165 m²',
    role: 'Full Interior Scope',
    status: 'Completed',
    folderColor: '#DEDFD9',
    tabLeft: '28%',
    materials: 'Slate Lacquer · Terrazzo · Linen Drapery',
    coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'is-21',
        layout: 'full',
        title: 'Cool Horizon Inside',
        subtitle: 'Extending architectural calm into daily domestic rituals.',
        body: 'A single continuous slate-gray cabinet wall integrates storage, media, and concealed bedroom portals.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80'
      }
    ]
  },
  {
    id: 'int-03',
    index: '03',
    title: 'Chifeng Concrete Gallery',
    titleZh: '赤峰白灰選物藝廊',
    year: '2025',
    typology: 'Retail & Gallery',
    location: 'Datong, Taipei',
    area: '88 m²',
    role: 'Spatial Concept',
    status: 'Completed',
    folderColor: '#D2D5D6',
    tabLeft: '52%',
    materials: 'Micro-cement · Bead-blasted Aluminum · Frosted Acrylic',
    coverImage: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'is-31',
        layout: 'split',
        title: 'Neutral Backdrop',
        subtitle: 'A quiet stone-gray vessel for rotating exhibitions.',
        body: 'Modular aluminum plinths allow curators to reconfigure the floor plan effortlessly between shows.',
        image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1400&q=80'
      }
    ]
  },
  {
    id: 'int-04',
    index: '04',
    title: 'Neihu Charcoal Studio',
    titleZh: '內湖深灰私人工作室',
    year: '2024',
    typology: 'Workspace',
    location: 'Neihu, Taipei',
    area: '130 m²',
    role: 'Architect-Led Fitout',
    status: 'Completed',
    folderColor: '#C4C9CD',
    tabLeft: '72%',
    materials: 'Pandomo Floor · Blackened Steel · Acoustic Wood Wool',
    coverImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80',
    slides: [
      {
        id: 'is-41',
        layout: 'split',
        title: 'Focus & Precision',
        subtitle: 'Minimizing visual noise for architectural model making.',
        body: 'A 4.8-meter cantilevered worktable anchors the studio for drawing reviews and material sampling.',
        image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80'
      }
    ]
  }
];

const INITIAL_PHOTO_BOOKS = [
  {
    id: 'book-kyushu',
    index: '01',
    title: 'North Kyushu 2026',
    titleZh: '北九州',
    year: '2026',
    location: 'Fukuoka · Mojiko · Beppu',
    spineColor: '#3D4650',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    pages: [
      {
        id: 'k-1',
        title: 'Arrival in Fukuoka',
        note: 'Winter sea wind along the concrete breakwater. Low overcast skies flatten the city into a calm study of slate grays.',
        caption: 'Fukuoka Coast — Nikon Z30',
        palette: ['#3D4650', '#6E7A85', '#A4AEB5', '#E6E7E5'],
        images: [
          { id: 'ki-1', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80', scale: 92, caption: 'Morning Street' }
        ]
      },
      {
        id: 'k-2',
        title: 'Quiet Geometry',
        note: 'Rhythmic shadows cast across station walkways and muted timber facades in the late afternoon.',
        caption: 'Mojiko Port — 35mm',
        palette: ['#2F363D', '#5D6872', '#B2B8BC', '#EFEFED'],
        images: [
          { id: 'ki-2', url: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1000&q=80', scale: 88, caption: 'Station Light' }
        ]
      },
      {
        id: 'k-3',
        title: 'City Perspective',
        note: 'Minimalist concrete volumes meet narrow urban lanes under soft twilight.',
        caption: 'Beppu Alley — Dusk',
        palette: ['#4A5560', '#7D8892', '#C5CBD0', '#F6F6F4'],
        images: [
          { id: 'ki-3', url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80', scale: 94, caption: 'Twilight Intersection' }
        ]
      },
      {
        id: 'k-4',
        title: 'Nocturne & Rain',
        note: 'Wet asphalt mirroring cool fluorescent signage after a quiet evening rain.',
        caption: 'Hakata Station — Night',
        palette: ['#1F2429', '#4E5861', '#99A2A9', '#DCDCD8'],
        images: [
          { id: 'ki-4', url: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=1000&q=80', scale: 90, caption: 'Rain Reflections' }
        ]
      }
    ]
  },
  {
    id: 'book-paris',
    index: '02',
    title: 'Paris 2026',
    titleZh: '巴黎',
    year: '2026',
    location: 'Left Bank · Marais · Seine',
    spineColor: '#56606A',
    coverImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
    pages: [
      {
        id: 'p-1',
        title: 'Haussmann Rhythm',
        note: 'Walking along the Seine, limestone facades and wrought-iron balconies compose a disciplined urban datum.',
        caption: 'Seine Bank — Morning',
        palette: ['#56606A', '#8D959C', '#C9C8C3', '#F2F2EE'],
        images: [
          { id: 'pi-1', url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80', scale: 92, caption: 'Parisian Dusk' }
        ]
      },
      {
        id: 'p-2',
        title: 'Bridge & Mist',
        note: 'Steel arches dissolving into the cool pale horizon above the river.',
        caption: 'Pont des Arts — 50mm',
        palette: ['#404850', '#778087', '#BDC2C6', '#EFEFED'],
        images: [
          { id: 'pi-2', url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1000&q=80', scale: 90, caption: 'River Horizon' }
        ]
      },
      {
        id: 'p-3',
        title: 'Glass & Limestone',
        note: 'Sharp diagonal light cutting across historic masonry inside the courtyard.',
        caption: 'Courtyard Study',
        palette: ['#3A4046', '#6E767E', '#B5B8BA', '#EAEAE6'],
        images: [
          { id: 'pi-3', url: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1000&q=80', scale: 88, caption: 'Geometry in Stone' }
        ]
      }
    ]
  },
  {
    id: 'book-jeju',
    index: '03',
    title: 'Jeju Island 2026',
    titleZh: '濟州島',
    year: '2026',
    location: 'Seogwipo · Aewol · Hallasan',
    spineColor: '#6D7378',
    coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    pages: [
      {
        id: 'j-1',
        title: 'Volcanic Calm',
        note: 'Dark basalt stone walls meeting minimalist white concrete against the relentless island wind.',
        caption: 'Aewol Coast — Dawn',
        palette: ['#2E353C', '#5C6670', '#A4ACB2', '#F6F6F4'],
        images: [
          { id: 'ji-1', url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80', scale: 92, caption: 'Dawn Horizon' }
        ]
      },
      {
        id: 'j-2',
        title: 'Ridge & Fog',
        note: 'Soft layers of morning fog obscuring the volcanic ridges across the island interior.',
        caption: 'Hallasan Trail',
        palette: ['#4A5560', '#818B94', '#C6CCD1', '#EFEFED'],
        images: [
          { id: 'ji-2', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80', scale: 90, caption: 'Mountain Mist' }
        ]
      }
    ]
  }
];

const INITIAL_TIMELINE = [
  {
    id: 'tl-1',
    year: '2026',
    category: 'Architecture',
    title: 'Qingtian Courtyard Residence — Construction Supervision',
    org: 'KHD Architects, Taipei',
    detail: 'Leading architectural concrete mockups, louver detailing, and interior coordination.'
  },
  {
    id: 'tl-2',
    year: '2026',
    category: 'Exhibition',
    title: 'Photobook Archive: North Kyushu / Paris / Jeju',
    org: 'Personal Edition · Nikon Z30',
    detail: 'Curated cool-tone architectural and travel sequences published as an interactive 3D book.'
  },
  {
    id: 'tl-3',
    year: '2025',
    category: 'Architecture',
    title: 'Tamsui Waterfront Pavilion — Shortlisted',
    org: 'KHD Architects',
    detail: 'Competition lead for waterfront site strategy, horizontal massing, and visual narrative.'
  },
  {
    id: 'tl-4',
    year: '2025',
    category: 'Interior',
    title: 'Dunnan Slate Apartment & Chifeng Gallery Completed',
    org: 'Private Commissions, Taipei',
    detail: 'Extended monochrome architectural detailing to residential and exhibition interiors.'
  },
  {
    id: 'tl-5',
    year: '2023',
    category: 'Architecture',
    title: 'Yangmingshan Mist Villa & Nangang Library Proposal',
    org: 'KHD Architects',
    detail: 'Executed villa construction administration and civic library spatial research.'
  },
  {
    id: 'tl-6',
    year: '2021',
    category: 'Architecture',
    title: 'B.Arch Graduation & Licensure Preparation',
    org: 'National Cheng Kung University',
    detail: 'Thesis exploring urban micro-climates and passive daylighting in high-density Taiwan.'
  }
];

// ============================================================================
// SUB-COMPONENT: Editorial Project Presentation & Block Editor Modal
// ============================================================================
function ProjectModal({ project, categoryLabel, onClose, onSave }) {
  const [slides, setSlides] = useState(project.slides || []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [editMode, setEditMode] = useState(false);

  const current = slides[activeIdx] || slides[0];

  const updateCurrent = (patch) => {
    setSlides((prev) => prev.map((s, i) => (i === activeIdx ? { ...s, ...patch } : s)));
  };

  const addSlide = (layout) => {
    const newSlide = {
      id: `sl-${Date.now()}`,
      layout,
      title: layout === 'specs' ? 'Specification Sheet' : 'New Editorial Block',
      subtitle: 'Concise caption or spatial note.',
      body: layout === 'specs' ? '' : 'Describe the design strategy, light quality, or structural detail.',
      image: project.coverImage,
      image2: project.coverImage,
      specs: layout === 'specs' ? [{ label: 'Location', value: project.location }, { label: 'Area', value: project.area }] : undefined
    };
    const next = [...slides, newSlide];
    setSlides(next);
    setActiveIdx(next.length - 1);
    setEditMode(true);
  };

  const moveSlide = (dir) => {
    const target = activeIdx + dir;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    [copy[activeIdx], copy[target]] = [copy[target], copy[activeIdx]];
    setSlides(copy);
    setActiveIdx(target);
  };

  const removeSlide = () => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((_, i) => i !== activeIdx));
    setActiveIdx((i) => Math.max(0, i - 1));
  };

  const handleSaveClose = () => {
    onSave({ ...project, slides });
    onClose();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setActiveIdx((i) => Math.max(0, i - 1));
      if (e.key === 'ArrowRight') setActiveIdx((i) => Math.min(slides.length - 1, i + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, slides.length]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A19]/75 p-3 backdrop-blur-sm md:p-6">
      <div className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden border border-[#DCDCD8] bg-[#F6F6F4] text-[#1A1A19] shadow-2xl">
        {/* Modal Header */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#DCDCD8] bg-white px-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#6E6E6A] uppercase">
              {categoryLabel} / {project.index}
            </span>
            <span className="hidden h-3 w-px bg-[#DCDCD8] sm:block" />
            <h3 className="text-xs font-medium md:text-sm">
              {project.title} <span className="hidden font-light text-[#6E6E6A] sm:inline">· {project.titleZh}</span>
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setEditMode((v) => !v)}
              className={`flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition ${
                editMode
                  ? 'border-[#4A5560] bg-[#4A5560] text-white'
                  : 'border-[#DCDCD8] text-[#6E6E6A] hover:border-[#1A1A19] hover:text-[#1A1A19]'
              }`}
            >
              <Edit3 className="h-3 w-3" /> {editMode ? 'Done' : 'Edit Blocks'}
            </button>
            <button
              onClick={handleSaveClose}
              className="flex h-7 w-7 items-center justify-center rounded border border-[#DCDCD8] text-[#6E6E6A] transition hover:border-[#1A1A19] hover:text-[#1A1A19]"
              aria-label="Close"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Slide Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          {current && (
            <div className="mx-auto max-w-4xl space-y-6">
              {/* Slide Title & Subtitle */}
              <div className="space-y-1.5 border-b border-[#DCDCD8] pb-4">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase">
                  <span>Slide {String(activeIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
                  <span>{current.layout}</span>
                </div>
                {editMode ? (
                  <div className="space-y-2 pt-1">
                    <input
                      value={current.title || ''}
                      onChange={(e) => updateCurrent({ title: e.target.value })}
                      className="w-full border border-[#DCDCD8] bg-white px-2.5 py-1 text-base font-normal focus:outline-none"
                    />
                    <input
                      value={current.subtitle || ''}
                      onChange={(e) => updateCurrent({ subtitle: e.target.value })}
                      className="w-full border border-[#DCDCD8] bg-white px-2.5 py-1 text-xs text-[#4A4A46] focus:outline-none"
                    />
                  </div>
                ) : (
                  <>
                    <h4 className="text-lg font-normal tracking-tight md:text-xl">{current.title}</h4>
                    <p className="text-xs text-[#6E6E6A]">{current.subtitle}</p>
                  </>
                )}
              </div>

              {/* Layout Renderers */}
              {current.layout === 'full' && (
                <div className="space-y-4">
                  <SafeImage
                    src={current.image}
                    alt={current.title}
                    className="aspect-[16/9] w-full border border-[#DCDCD8] object-cover"
                  />
                  {editMode ? (
                    <textarea
                      rows={3}
                      value={current.body || ''}
                      onChange={(e) => updateCurrent({ body: e.target.value })}
                      className="w-full border border-[#DCDCD8] bg-white p-2.5 text-xs leading-relaxed focus:outline-none"
                    />
                  ) : (
                    current.body && <p className="max-w-2xl text-xs leading-relaxed text-[#4A4A46] md:text-sm">{current.body}</p>
                  )}
                </div>
              )}

              {current.layout === 'split' && (
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <SafeImage
                      src={current.image}
                      alt={current.title}
                      className="aspect-[4/3] w-full border border-[#DCDCD8] object-cover"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-5">
                    {editMode ? (
                      <textarea
                        rows={6}
                        value={current.body || ''}
                        onChange={(e) => updateCurrent({ body: e.target.value })}
                        className="w-full border border-[#DCDCD8] bg-white p-2.5 text-xs leading-relaxed focus:outline-none"
                      />
                    ) : (
                      <p className="text-xs leading-relaxed text-[#4A4A46] md:text-sm">{current.body}</p>
                    )}
                    <div className="grid grid-cols-2 gap-3 border-t border-[#DCDCD8] pt-3 font-mono text-[10px] text-[#6E6E6A]">
                      <div>
                        <div className="uppercase opacity-70">Location</div>
                        <div className="mt-0.5 text-[#1A1A19]">{project.location}</div>
                      </div>
                      <div>
                        <div className="uppercase opacity-70">Area</div>
                        <div className="mt-0.5 text-[#1A1A19]">{project.area}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {current.layout === 'dual' && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <SafeImage
                      src={current.image}
                      alt={current.title}
                      className="aspect-[4/3] w-full border border-[#DCDCD8] object-cover"
                    />
                    <SafeImage
                      src={current.image2 || current.image}
                      alt={current.title}
                      className="aspect-[4/3] w-full border border-[#DCDCD8] object-cover"
                    />
                  </div>
                  {editMode ? (
                    <textarea
                      rows={2}
                      value={current.body || ''}
                      onChange={(e) => updateCurrent({ body: e.target.value })}
                      className="w-full border border-[#DCDCD8] bg-white p-2.5 text-xs focus:outline-none"
                    />
                  ) : (
                    current.body && <p className="text-xs leading-relaxed text-[#4A4A46]">{current.body}</p>
                  )}
                </div>
              )}

              {current.layout === 'specs' && (
                <div className="divide-y divide-[#DCDCD8] border-y border-[#DCDCD8] bg-white">
                  {(current.specs || []).map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 px-4 py-3 text-xs">
                      <span className="col-span-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6E6A]">
                        {row.label}
                      </span>
                      <span className="col-span-8 text-[#1A1A19]">{row.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Block Editor Controls */}
              {editMode && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCDCD8] pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 font-mono text-[10px] uppercase text-[#6E6E6A]">+ Block:</span>
                    {[
                      { id: 'full', label: 'Full Image' },
                      { id: 'dual', label: 'Dual Column' },
                      { id: 'split', label: 'Split Text' },
                      { id: 'specs', label: 'Spec Sheet' }
                    ].map((b) => (
                      <button
                        key={b.id}
                        onClick={() => addSlide(b.id)}
                        className="rounded border border-[#DCDCD8] bg-white px-2 py-1 font-mono text-[10px] text-[#4A4A46] hover:border-[#1A1A19]"
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => moveSlide(-1)}
                      disabled={activeIdx === 0}
                      className="rounded border border-[#DCDCD8] bg-white px-2 py-1 font-mono text-[10px] disabled:opacity-30"
                    >
                      ← Move
                    </button>
                    <button
                      onClick={() => moveSlide(1)}
                      disabled={activeIdx === slides.length - 1}
                      className="rounded border border-[#DCDCD8] bg-white px-2 py-1 font-mono text-[10px] disabled:opacity-30"
                    >
                      Move →
                    </button>
                    <button
                      onClick={removeSlide}
                      disabled={slides.length <= 1}
                      className="rounded border border-[#DCDCD8] bg-white p-1 text-[#6E6E6A] hover:text-[#1A1A19] disabled:opacity-30"
                      title="Delete Slide"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Slide Navigation */}
        <div className="flex h-12 shrink-0 items-center justify-between border-t border-[#DCDCD8] bg-white px-5">
          <button
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            disabled={activeIdx === 0}
            className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A4A46] transition hover:text-[#1A1A19] disabled:opacity-30"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Prev
          </button>

          <div className="flex items-center gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5 transition-all ${
                  idx === activeIdx ? 'w-5 bg-[#4A5560]' : 'w-1.5 bg-[#DCDCD8] hover:bg-[#6E6E6A]'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setActiveIdx((i) => Math.min(slides.length - 1, i + 1))}
            disabled={activeIdx === slides.length - 1}
            className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A4A46] transition hover:text-[#1A1A19] disabled:opacity-30"
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: True 3D Physical Hardcover Flipbook Viewer
// ============================================================================
function FlipbookViewer({ book, onClose, onUpdateBook }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
  const fileInputRef = useRef(null);

  const pages = book.pages || [];
  const total = pages.length;
  const activePage = pages[currentIdx] || pages[0];

  const goPrev = useCallback(() => setCurrentIdx((i) => Math.max(0, i - 1)), []);
  const goNext = useCallback(() => setCurrentIdx((i) => Math.min(total - 1, i + 1)), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goPrev, goNext, onClose]);

  const updatePage = (patch) => {
    const nextPages = pages.map((p, i) => (i === currentIdx ? { ...p, ...patch } : p));
    onUpdateBook({ ...book, pages: nextPages });
  };

  const addPage = () => {
    const newPage = {
      id: `pg-${Date.now()}`,
      title: `Sequence ${String(pages.length + 1).padStart(2, '0')}`,
      note: 'Write a brief travel or architectural observation.',
      caption: `${book.location} — Nikon Z30`,
      palette: ['#3D4650', '#6E7A85', '#B2B8BC', '#EFEFED'],
      images: []
    };
    const nextPages = [...pages, newPage];
    onUpdateBook({ ...book, pages: nextPages });
    setCurrentIdx(nextPages.length - 1);
    setEditDrawerOpen(true);
  };

  const deletePage = () => {
    if (pages.length <= 1) return;
    const nextPages = pages.filter((_, i) => i !== currentIdx);
    onUpdateBook({ ...book, pages: nextPages });
    setCurrentIdx((i) => Math.max(0, i - 1));
  };

  const handleUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                url: reader.result,
                scale: 90,
                caption: file.name.replace(/\.[^/.]+$/, '')
              });
            reader.readAsDataURL(file);
          })
      )
    ).then((imgs) => {
      updatePage({ images: [...(activePage?.images || []), ...imgs] });
    });
    e.target.value = '';
  };

  const renderLeftPage = (page, idx) => (
    <div className="flex h-full flex-col justify-between bg-[#F6F6F4] p-7 text-[#1A1A19] md:p-10">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase">
        <span>{book.title}</span>
        <span>{String(idx * 2 + 1).padStart(2, '0')}</span>
      </div>

      <div className="my-auto max-w-xs space-y-3">
        <h3 className="text-lg font-normal tracking-tight text-[#1A1A19] md:text-xl">
          {page?.title || 'Untitled Spread'}
        </h3>
        <div className="h-px w-8 bg-[#4A5560]" />
        <p className="text-xs leading-relaxed text-[#4A4A46]">{page?.note}</p>
      </div>

      <div className="flex items-center justify-between border-t border-[#DCDCD8] pt-3">
        <div className="flex items-center gap-1.5">
          {(page?.palette || []).map((hex, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full border border-[#1A1A19]/10"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
        <span className="font-mono text-[9px] tracking-[0.14em] text-[#6E6E6A] uppercase">
          {page?.caption || book.location}
        </span>
      </div>
    </div>
  );

  const renderRightPage = (page, idx) => (
    <div className="flex h-full flex-col justify-between bg-[#EFEFED] p-7 text-[#1A1A19] md:p-10">
      <div className="flex justify-end font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase">
        <span>{String(idx * 2 + 2).padStart(2, '0')}</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center">
        {page?.images && page.images.length > 0 ? (
          <div
            className="flex flex-col items-center transition-all"
            style={{ width: `${page.images[0].scale || 90}%` }}
          >
            <SafeImage
              src={page.images[0].url}
              alt={page.images[0].caption}
              className="aspect-[4/3] w-full border border-[#DCDCD8] object-cover shadow-sm"
            />
            <span className="mt-2 font-mono text-[9px] tracking-[0.12em] text-[#6E6E6A] uppercase">
              {page.images[0].caption}
            </span>
          </div>
        ) : (
          <div className="flex aspect-[4/3] w-[85%] flex-col items-center justify-center border border-dashed border-[#DCDCD8] text-[#6E6E6A]">
            <ImageIcon className="mb-1.5 h-5 w-5 opacity-40" />
            <span className="font-mono text-[10px] uppercase">No Photo Attached</span>
          </div>
        )}
      </div>

      <div className="h-3" />
    </div>
  );

  const COOL_PALETTE_OPTIONS = [
    ['#3D4650', '#6E7A85', '#A4AEB5', '#E6E7E5'],
    ['#2F363D', '#5D6872', '#B2B8BC', '#EFEFED'],
    ['#4A5560', '#7D8892', '#C5CBD0', '#F6F6F4'],
    ['#56606A', '#8D959C', '#C9C8C3', '#F2F2EE']
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1A1A19]/95 text-[#F6F6F4] backdrop-blur-sm overflow-hidden">
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />

      {/* Header */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-5 md:px-10">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-3.5 w-3.5 text-[#A4AEB5]" strokeWidth={1.5} />
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#A4AEB5] uppercase">
            Photobook {book.index} · {book.year}
          </span>
        </div>
        <div className="text-center">
          <h2 className="text-xs font-medium tracking-wide md:text-sm">
            {book.title} <span className="font-light text-[#A4AEB5]">/ {book.titleZh}</span>
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditDrawerOpen((v) => !v)}
            className={`flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition ${
              editDrawerOpen
                ? 'border-white bg-white text-[#1A1A19]'
                : 'border-white/20 text-[#F6F6F4] hover:border-white/60'
            }`}
          >
            <Edit3 className="h-3 w-3" /> Edit Pages
          </button>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded border border-white/20 text-white transition hover:bg-white hover:text-[#1A1A19]"
            aria-label="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* True 3D Double-Page Book Stage */}
      <div className="relative flex flex-1 items-center justify-center px-4 py-6 md:px-12 overflow-hidden">
        <button
          onClick={goPrev}
          disabled={currentIdx <= 0}
          className="z-30 mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-[#1A1A19] disabled:opacity-25 md:mr-6"
          aria-label="Previous Spread"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Book Container with Perspective */}
        <div className="relative h-[420px] w-full max-w-[920px] md:h-[510px]" style={{ perspective: '2200px' }}>
          {/* Layered Paper Edge Thickness (Left & Right) */}
          <div className="pointer-events-none hidden md:block absolute -left-2.5 top-1.5 bottom-1.5 w-2.5 rounded-l-sm border-y border-l border-[#B8BFC5] bg-[repeating-linear-gradient(to_right,#DCDCD8_0px,#F6F6F4_1px,#DCDCD8_2px)]" />
          <div className="pointer-events-none hidden md:block absolute -right-2.5 top-1.5 bottom-1.5 w-2.5 rounded-r-sm border-y border-r border-[#B8BFC5] bg-[repeating-linear-gradient(to_right,#DCDCD8_0px,#F6F6F4_1px,#DCDCD8_2px)]" />

          {/* Desktop True 3D Turning Leaves */}
          <div className="relative hidden h-full w-full md:block" style={{ transformStyle: 'preserve-3d' }}>
            {/* Static Base Left Face */}
            <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-sm border border-[#DCDCD8] shadow-2xl">
              {renderLeftPage(activePage, currentIdx)}
            </div>

            {/* Static Base Right Face */}
            <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden rounded-r-sm border border-[#DCDCD8] shadow-2xl">
              {renderRightPage(activePage, currentIdx)}
            </div>

            {/* Inner Spine Crease Shadow */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 z-40 w-10 -translate-x-1/2 bg-gradient-to-r from-black/0 via-black/15 to-black/0" />

            {/* Turning Leaf Sheets */}
            {pages.map((sheet, idx) => {
              const isFlipped = idx < currentIdx;
              const nextSheet = pages[idx + 1] || sheet;
              const zIndex = isFlipped ? idx + 1 : total - idx;
              return (
                <div
                  key={sheet.id}
                  onClick={() => (isFlipped ? goPrev() : goNext())}
                  className="absolute inset-y-0 right-0 w-1/2 cursor-pointer"
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                    transition: 'transform 0.85s cubic-bezier(0.645, 0.045, 0.355, 1)',
                    zIndex
                  }}
                >
                  {/* Front of leaf (Right Page) */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-sm border border-[#DCDCD8] shadow-md"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {renderRightPage(sheet, idx)}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent" />
                  </div>

                  {/* Back of leaf (Left Page of next spread) */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-sm border border-[#DCDCD8] shadow-md"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    {renderLeftPage(nextSheet, Math.min(idx + 1, total - 1))}
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/10 to-transparent" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Stacked Spread */}
          <div className="flex h-full w-full flex-col overflow-hidden rounded-sm border border-[#DCDCD8] bg-[#F6F6F4] shadow-2xl md:hidden">
            <div className="h-1/2 overflow-y-auto border-b border-[#DCDCD8]">{renderLeftPage(activePage, currentIdx)}</div>
            <div className="h-1/2 overflow-y-auto">{renderRightPage(activePage, currentIdx)}</div>
          </div>
        </div>

        <button
          onClick={goNext}
          disabled={currentIdx >= total - 1}
          className="z-30 ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-[#1A1A19] disabled:opacity-25 md:ml-6"
          aria-label="Next Spread"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Toggleable Right-Side Edit Pages Drawer */}
        {editDrawerOpen && activePage && (
          <div className="absolute right-0 top-0 bottom-0 z-40 flex w-72 flex-col border-l border-white/15 bg-[#1A1A19] p-5 text-[#F6F6F4] shadow-2xl overflow-y-auto">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase">Edit Spread {currentIdx + 1}</span>
              <button onClick={() => setEditDrawerOpen(false)} className="text-[#A4AEB5] hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="mb-1 block font-mono text-[9px] uppercase text-[#A4AEB5]">Title</label>
                <input
                  value={activePage.title || ''}
                  onChange={(e) => updatePage({ title: e.target.value })}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[9px] uppercase text-[#A4AEB5]">Note</label>
                <textarea
                  rows={3}
                  value={activePage.note || ''}
                  onChange={(e) => updatePage({ note: e.target.value })}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[9px] uppercase text-[#A4AEB5]">Caption</label>
                <input
                  value={activePage.caption || ''}
                  onChange={(e) => updatePage({ caption: e.target.value })}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[9px] uppercase text-[#A4AEB5]">Photo</label>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-1.5 rounded border border-white/20 bg-white/5 py-2 text-xs hover:bg-white/10"
                >
                  <Upload className="h-3.5 w-3.5" /> Upload Local Photo
                </button>
                {activePage.images?.[0] && (
                  <div className="mt-2.5 space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-[#A4AEB5]">
                      <span>Image Scale</span>
                      <span>{activePage.images[0].scale || 90}%</span>
                    </div>
                    <input
                      type="range"
                      min="45"
                      max="100"
                      value={activePage.images[0].scale || 90}
                      onChange={(e) => {
                        const scale = Number(e.target.value);
                        updatePage({
                          images: activePage.images.map((im, i) => (i === 0 ? { ...im, scale } : im))
                        });
                      }}
                      className="w-full accent-[#A4AEB5]"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[9px] uppercase text-[#A4AEB5]">Cool-Tone Palette Dots</label>
                <div className="grid grid-cols-2 gap-2">
                  {COOL_PALETTE_OPTIONS.map((pal, i) => (
                    <button
                      key={i}
                      onClick={() => updatePage({ palette: pal })}
                      className="flex items-center gap-1 rounded border border-white/15 bg-white/5 p-1.5 hover:border-white/50"
                    >
                      {pal.map((hex, j) => (
                        <span key={j} className="h-3 w-3 rounded-full" style={{ backgroundColor: hex }} />
                      ))}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 border-t border-white/10 pt-4">
                <button
                  onClick={addPage}
                  className="flex flex-1 items-center justify-center gap-1 rounded border border-white/20 py-1.5 text-[11px] hover:bg-white/10"
                >
                  <Plus className="h-3 w-3" /> Add Spread
                </button>
                <button
                  onClick={deletePage}
                  disabled={pages.length <= 1}
                  className="flex items-center justify-center rounded border border-white/20 px-2.5 py-1.5 text-[#A4AEB5] hover:text-white disabled:opacity-30"
                  title="Delete Spread"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Minimal Bottom Progress Strip */}
      <div className="flex h-12 shrink-0 items-center justify-center gap-4 border-t border-white/10 font-mono text-[10px] tracking-[0.14em] text-[#A4AEB5] uppercase">
        <span>Spread {String(currentIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <span className="hidden opacity-40 sm:inline">·</span>
        <span className="hidden sm:inline">Click page edges or use ← / → keys</span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [profile, setProfile] = usePersistentState(STORAGE_KEYS.profile, INITIAL_PROFILE);
  const [archProjects, setArchProjects] = usePersistentState(STORAGE_KEYS.arch, INITIAL_ARCH_PROJECTS);
  const [interiorProjects, setInteriorProjects] = usePersistentState(STORAGE_KEYS.interior, INITIAL_INTERIOR_PROJECTS);
  const [photoBooks, setPhotoBooks] = usePersistentState(STORAGE_KEYS.books, INITIAL_PHOTO_BOOKS);
  const [timeline, setTimeline] = usePersistentState(STORAGE_KEYS.timeline, INITIAL_TIMELINE);

  const [scrollY, setScrollY] = useState(0);
  const [hoveredArchId, setHoveredArchId] = useState(INITIAL_ARCH_PROJECTS[0].id);
  const [activeInteriorId, setActiveInteriorId] = useState(INITIAL_INTERIOR_PROJECTS[0].id);
  const [modalState, setModalState] = useState(null); // { data, category: 'arch' | 'interior' }
  const [activeBookId, setActiveBookId] = useState(null);
  const [shelfView, setShelfView] = useState('spine'); // 'spine' | 'grid'
  const [bookQuery, setBookQuery] = useState('');
  const [timelineFilter, setTimelineFilter] = useState('All');
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [newEntry, setNewEntry] = useState({ year: '2026', category: 'Architecture', title: '', org: '', detail: '' });
  const avatarInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveProject = (updated) => {
    if (!modalState) return;
    if (modalState.category === 'arch') {
      setArchProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    } else {
      setInteriorProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    }
    setModalState((prev) => (prev ? { ...prev, data: updated } : null));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProfile((prev) => ({ ...prev, avatar: reader.result }));
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddTimelineEntry = (e) => {
    e.preventDefault();
    if (!newEntry.title.trim()) return;
    setTimeline((prev) => [{ id: `tl-${Date.now()}`, ...newEntry }, ...prev]);
    setNewEntry({ year: '2026', category: 'Architecture', title: '', org: '', detail: '' });
    setShowAddEntry(false);
  };

  const handleResetDemo = () => {
    try {
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    } catch (e) {
      console.warn('Reset error:', e);
    }
    setProfile(INITIAL_PROFILE);
    setArchProjects(INITIAL_ARCH_PROJECTS);
    setInteriorProjects(INITIAL_INTERIOR_PROJECTS);
    setPhotoBooks(INITIAL_PHOTO_BOOKS);
    setTimeline(INITIAL_TIMELINE);
  };

  const filteredBooks = photoBooks.filter((b) => {
    if (!bookQuery.trim()) return true;
    const q = bookQuery.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.titleZh.toLowerCase().includes(q) ||
      b.year.includes(q) ||
      b.location.toLowerCase().includes(q)
    );
  });

  const filteredTimeline = timelineFilter === 'All' ? timeline : timeline.filter((t) => t.category === timelineFilter);
  const activeBook = photoBooks.find((b) => b.id === activeBookId);

  return (
    <div className="min-h-screen bg-[#F6F6F4] text-[#1A1A19] selection:bg-[#4A5560] selection:text-white">
      <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />

      {/* ================================================================= */}
      {/* STICKY MINIMALIST HEADER                                          */}
      {/* ================================================================= */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#DCDCD8] bg-[#F6F6F4]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 md:px-8">
          <button
            onClick={() => scrollTo('home')}
            className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#1A1A19] uppercase"
          >
            HSIEH KUN-LIN
          </button>

          <nav className="flex items-center gap-3 md:gap-7">
            {[
              { id: 'architecture', label: '01 Architecture' },
              { id: 'interior', label: '02 Interior' },
              { id: 'photography', label: '03 Photography' },
              { id: 'about', label: '04 About' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="font-mono text-[10px] tracking-[0.1em] text-[#6E6E6A] uppercase transition hover:text-[#1A1A19] md:text-[11px]"
              >
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.label.split(' ')[0]}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ================================================================= */}
      {/* CALM HERO SECTION                                                 */}
      {/* ================================================================= */}
      <section id="home" className="relative overflow-hidden px-4 py-20 md:px-8 md:py-28">
        {/* Subtle Architectural Hairline Grid */}
        <div
          className="pointer-events-none absolute inset-0 mx-auto grid max-w-6xl grid-cols-4 divide-x divide-[#DCDCD8]/60 border-x border-[#DCDCD8]/60"
          style={{ transform: `translateY(${scrollY * 0.06}px)` }}
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-12 flex items-center justify-between border-b border-[#DCDCD8] pb-3 font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase md:text-[11px]">
            <span>{profile.location}</span>
            <span>Monograph Archive · 2021–2026</span>
          </div>

          <div
            className="max-w-xl space-y-4"
            style={{ transform: `translateY(${scrollY * -0.04}px)`, transition: 'transform 0.1s linear' }}
          >
            <h1 className="text-3xl font-light tracking-tight text-[#1A1A19] md:text-5xl">
              {profile.nameEn} <span className="font-light text-[#6E6E6A]">/ {profile.nameZh}</span>
            </h1>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#4A5560] uppercase">
              Architect & Project Manager — Taipei
            </p>
            <p className="text-xs leading-relaxed text-[#4A4A46] md:text-sm">
              {profile.philosophy}
            </p>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-[#DCDCD8] pt-6">
            {[
              { id: 'architecture', label: '01 Architecture Archive' },
              { id: 'interior', label: '02 Interior Archive' },
              { id: 'photography', label: '03 Travel Photobooks' },
              { id: 'about', label: '04 About & Chronicle' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="group flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase transition hover:text-[#1A1A19]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3 w-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 01 ARCHITECTURE — VERTICAL SIDE-TABBED FOLDER ARCHIVE             */}
      {/* ================================================================= */}
      <section id="architecture" className="border-t border-[#DCDCD8] bg-[#EFEFED] px-4 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div className="space-y-1">
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase">01 / Side-Tabbed Files</span>
              <h2 className="text-xl font-normal tracking-tight text-[#1A1A19] md:text-2xl">Architecture</h2>
            </div>
            <p className="text-xs text-[#6E6E6A]">Hover a folder tab to pull forward; click to open the presentation.</p>
          </div>

          <div className="flex flex-col gap-2.5 md:flex-row md:items-stretch md:gap-2">
            {archProjects.map((project) => {
              const isExpanded = hoveredArchId === project.id;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setHoveredArchId(project.id)}
                  onClick={() => setModalState({ data: project, category: 'arch' })}
                  className={`group relative flex cursor-pointer overflow-hidden border border-[#DCDCD8] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[400px] ${
                    isExpanded
                      ? 'md:flex-[3.4] md:-translate-y-1.5 md:shadow-lg'
                      : 'md:flex-[0.9] hover:border-[#4A5560]/40'
                  }`}
                  style={{ backgroundColor: project.folderColor }}
                >
                  {/* Vertical Side Index Tab */}
                  <div className="flex w-12 shrink-0 flex-col items-center justify-between border-r border-[#DCDCD8] py-4 text-[#1A1A19]">
                    <span className="font-mono text-[10px] font-medium tracking-[0.12em]">{project.index}</span>
                    <span
                      className="font-mono text-[10px] tracking-[0.16em] text-[#4A4A46] uppercase whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl' }}
                    >
                      {project.typology}
                    </span>
                    <span className="font-mono text-[9px] text-[#6E6E6A]">{project.year}</span>
                  </div>

                  {/* Pull-Out Preview Area */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-5 transition-opacity duration-300 ${
                      isExpanded ? 'opacity-100' : 'md:opacity-0'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DCDCD8] bg-[#F6F6F4]">
                      <SafeImage
                        src={project.coverImage}
                        alt={project.title}
                        className="h-full w-full object-cover grayscale-[20%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      />
                    </div>

                    <div className="mt-4 space-y-1">
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#6E6E6A] uppercase">
                        <span>{project.location}</span>
                        <span>{project.area}</span>
                      </div>
                      <h3 className="text-base font-normal tracking-tight text-[#1A1A19]">
                        {project.title}{' '}
                        <span className="text-xs font-light text-[#6E6E6A]">· {project.titleZh}</span>
                      </h3>
                      <div className="flex items-center justify-between pt-2 font-mono text-[10px] tracking-[0.12em] text-[#4A5560] uppercase">
                        <span>{project.status}</span>
                        <span className="inline-flex items-center gap-1">
                          Open File <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 02 INTERIOR DESIGN — HORIZONTAL TOP-TABBED LAYERED ARCHIVE        */}
      {/* ================================================================= */}
      <section id="interior" className="border-t border-[#DCDCD8] bg-[#F6F6F4] px-4 py-20 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div className="space-y-1">
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase">02 / Layered Top-Tab Archive</span>
              <h2 className="text-xl font-normal tracking-tight text-[#1A1A19] md:text-2xl">Interior Design</h2>
            </div>
            <p className="text-xs text-[#6E6E6A]">Select a tabbed folder to inspect material palette and spaces.</p>
          </div>

          <div className="flex flex-col">
            {interiorProjects.map((item, idx) => {
              const isActive = activeInteriorId === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveInteriorId(item.id)}
                  onClick={() => setModalState({ data: item, category: 'interior' })}
                  className={`relative cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx > 0 ? '-mt-4' : ''
                  } ${isActive ? 'z-20 -translate-y-1' : 'z-10'}`}
                >
                  {/* Stepped Top Folder Tab */}
                  <div className="flex" style={{ paddingLeft: item.tabLeft }}>
                    <div
                      className="flex items-center gap-2 rounded-t-sm border-x border-t border-[#DCDCD8] px-4 py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase"
                      style={{ backgroundColor: item.folderColor }}
                    >
                      <span className="text-[#4A5560]">{item.index}</span>
                      <span className="text-[#1A1A19]">{item.typology}</span>
                    </div>
                  </div>

                  {/* Folder Body */}
                  <div
                    className={`overflow-hidden border border-[#DCDCD8] transition-all duration-500 ${
                      isActive ? 'p-5 md:p-6 shadow-md' : 'px-5 py-3.5'
                    }`}
                    style={{ backgroundColor: item.folderColor }}
                  >
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                      <div className="space-y-1">
                        <h3 className="text-sm font-normal text-[#1A1A19] md:text-base">
                          {item.title} <span className="text-xs font-light text-[#6E6E6A]">· {item.titleZh}</span>
                        </h3>
                        <p className="font-mono text-[10px] tracking-[0.1em] text-[#6E6E6A] uppercase">
                          {item.location} · {item.area} · {item.year}
                        </p>
                        {isActive && (
                          <p className="pt-1 text-xs text-[#4A4A46]">{item.materials}</p>
                        )}
                      </div>

                      {isActive && (
                        <div className="flex items-center gap-4">
                          <div className="h-20 w-32 shrink-0 overflow-hidden border border-[#DCDCD8] bg-white">
                            <SafeImage
                              src={item.coverImage}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#4A5560]" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 03 PHOTOGRAPHY — INTERACTIVE SPINE SHELF & GRID FINDER            */}
      {/* ================================================================= */}
      <section id="photography" className="border-t border-[#DCDCD8] bg-[#EFEFED] px-4 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-1">
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase">03 / Interactive Photobook Finder</span>
              <h2 className="text-xl font-normal tracking-tight text-[#1A1A19] md:text-2xl">Photography</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {shelfView === 'grid' && (
                <div className="flex items-center gap-1.5 border border-[#DCDCD8] bg-white px-2.5 py-1">
                  <Search className="h-3 w-3 text-[#6E6E6A]" />
                  <input
                    value={bookQuery}
                    onChange={(e) => setBookQuery(e.target.value)}
                    placeholder="Filter trip or year..."
                    className="w-32 bg-transparent font-mono text-[10px] text-[#1A1A19] focus:outline-none"
                  />
                </div>
              )}

              <div className="flex border border-[#DCDCD8] bg-white p-0.5">
                <button
                  onClick={() => setShelfView('spine')}
                  className={`flex items-center gap-1.5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition ${
                    shelfView === 'spine' ? 'bg-[#4A5560] text-white' : 'text-[#6E6E6A] hover:text-[#1A1A19]'
                  }`}
                >
                  <Layers className="h-3 w-3" /> Spine Shelf
                </button>
                <button
                  onClick={() => setShelfView('grid')}
                  className={`flex items-center gap-1.5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition ${
                    shelfView === 'grid' ? 'bg-[#4A5560] text-white' : 'text-[#6E6E6A] hover:text-[#1A1A19]'
                  }`}
                >
                  <Grid className="h-3 w-3" /> Grid Index
                </button>
              </div>
            </div>
          </div>

          {shelfView === 'spine' ? (
            /* Interactive Upright Spine Shelf View */
            <div>
              <div className="flex flex-col gap-3 md:min-h-[340px] md:flex-row md:items-end md:gap-3">
                {photoBooks.map((book) => (
                  <div
                    key={book.id}
                    onClick={() => setActiveBookId(book.id)}
                    className="group relative flex cursor-pointer overflow-hidden border border-[#DCDCD8] bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[320px] md:w-20 md:hover:w-[340px] md:hover:-translate-y-2 md:hover:shadow-xl"
                  >
                    {/* Book Spine */}
                    <div
                      className="flex w-16 shrink-0 flex-col items-center justify-between py-5 text-[#F6F6F4] md:w-20"
                      style={{ backgroundColor: book.spineColor }}
                    >
                      <span className="font-mono text-[10px] opacity-75">{book.index}</span>
                      <span
                        className="text-xs font-light tracking-[0.18em] whitespace-nowrap"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        {book.title}
                      </span>
                      <span className="font-mono text-[9px] opacity-70">{book.year}</span>
                    </div>

                    {/* Pull-Out Cover Preview */}
                    <div className="flex flex-1 flex-col justify-between p-4 md:opacity-0 md:transition-opacity md:duration-300 md:group-hover:opacity-100">
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DCDCD8] bg-[#F6F6F4]">
                        <SafeImage
                          src={book.coverImage}
                          alt={book.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-3 space-y-1">
                        <h3 className="text-sm font-normal text-[#1A1A19]">
                          {book.title} <span className="text-xs text-[#6E6E6A]">· {book.titleZh}</span>
                        </h3>
                        <p className="font-mono text-[10px] text-[#6E6E6A] uppercase">{book.location}</p>
                        <div className="flex items-center justify-between pt-1.5 font-mono text-[10px] text-[#4A5560] uppercase">
                          <span>{book.pages.length * 2} Pages</span>
                          <span className="inline-flex items-center gap-1">
                            Open Book <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Architectural Shelf Line */}
              <div className="h-2 w-full border-t border-[#DCDCD8] bg-[#DCDCD8]" />
            </div>
          ) : (
            /* Uniform 3-Column Grid Index View */
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBooks.map((book) => (
                <div
                  key={book.id}
                  onClick={() => setActiveBookId(book.id)}
                  className="group cursor-pointer overflow-hidden border border-[#DCDCD8] bg-white p-2.5 transition duration-300 hover:-translate-y-1 hover:border-[#4A5560]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEFED]">
                    <SafeImage
                      src={book.coverImage}
                      alt={book.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between px-1.5 pt-3 pb-1">
                    <div>
                      <h3 className="text-xs font-medium text-[#1A1A19] md:text-sm">
                        {book.title} <span className="font-light text-[#6E6E6A]">· {book.titleZh}</span>
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] text-[#6E6E6A] uppercase">{book.location}</p>
                    </div>
                    <span className="font-mono text-[10px] text-[#4A5560]">{book.pages.length * 2}p</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 04 ABOUT & CHRONOLOGICAL CHRONICLE                                */}
      {/* ================================================================= */}
      <section id="about" className="border-t border-[#DCDCD8] bg-[#F6F6F4] px-4 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 space-y-1">
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase">04 / Biography & Timeline</span>
            <h2 className="text-xl font-normal tracking-tight text-[#1A1A19] md:text-2xl">About & Chronicle</h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Concise Profile Card */}
            <div className="space-y-5 lg:col-span-4">
              <div className="group relative aspect-[4/5] w-full overflow-hidden border border-[#DCDCD8] bg-[#EFEFED]">
                <SafeImage
                  src={profile.avatar}
                  alt={profile.nameEn}
                  className="h-full w-full object-cover grayscale-[35%] transition duration-500 group-hover:grayscale-0"
                />
                <button
                  onClick={() => avatarInputRef.current?.click()}
                  className="absolute right-3 bottom-3 flex items-center gap-1 border border-[#DCDCD8] bg-[#F6F6F4]/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#1A1A19] opacity-0 transition group-hover:opacity-100"
                >
                  <Upload className="h-3 w-3" /> Photo
                </button>
              </div>

              <div className="space-y-2 border-t border-[#DCDCD8] pt-4">
                <h3 className="text-base font-normal text-[#1A1A19]">
                  {profile.nameEn} <span className="text-sm text-[#6E6E6A]">/ {profile.nameZh}</span>
                </h3>
                <p className="text-xs text-[#4A5560]">{profile.role}</p>
                <div className="space-y-1.5 pt-2 font-mono text-[10px] text-[#6E6E6A]">
                  <div className="flex items-center gap-2"><MapPin className="h-3 w-3" /> {profile.location}</div>
                  <div className="flex items-center gap-2"><Award className="h-3 w-3" /> {profile.education}</div>
                  <div className="flex items-center gap-2"><Camera className="h-3 w-3" /> {profile.camera}</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hairline-Ruled Year-by-Year Chronicle */}
            <div className="lg:col-span-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCDCD8] pb-3">
                <div className="flex flex-wrap gap-3">
                  {['All', 'Architecture', 'Interior', 'Exhibition'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setTimelineFilter(cat)}
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] transition ${
                        timelineFilter === cat
                          ? 'text-[#1A1A19] underline underline-offset-8 decoration-[#4A5560]'
                          : 'text-[#6E6E6A] hover:text-[#1A1A19]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowAddEntry((v) => !v)}
                  className="inline-flex items-center gap-1 border border-[#DCDCD8] bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#4A4A46] transition hover:border-[#1A1A19] hover:text-[#1A1A19]"
                >
                  <Plus className="h-3 w-3" /> Add Entry
                </button>
              </div>

              {showAddEntry && (
                <form
                  onSubmit={handleAddTimelineEntry}
                  className="mb-6 space-y-3 border border-[#DCDCD8] bg-white p-4"
                >
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      value={newEntry.year}
                      onChange={(e) => setNewEntry({ ...newEntry, year: e.target.value })}
                      placeholder="Year"
                      className="border border-[#DCDCD8] px-2.5 py-1.5 font-mono text-xs focus:outline-none"
                    />
                    <select
                      value={newEntry.category}
                      onChange={(e) => setNewEntry({ ...newEntry, category: e.target.value })}
                      className="border border-[#DCDCD8] bg-white px-2.5 py-1.5 font-mono text-xs focus:outline-none"
                    >
                      <option>Architecture</option>
                      <option>Interior</option>
                      <option>Exhibition</option>
                    </select>
                    <input
                      value={newEntry.org}
                      onChange={(e) => setNewEntry({ ...newEntry, org: e.target.value })}
                      placeholder="Studio / Org"
                      className="border border-[#DCDCD8] px-2.5 py-1.5 text-xs focus:outline-none"
                    />
                  </div>
                  <input
                    required
                    value={newEntry.title}
                    onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                    placeholder="Project or milestone title"
                    className="w-full border border-[#DCDCD8] px-2.5 py-1.5 text-xs focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={newEntry.detail}
                    onChange={(e) => setNewEntry({ ...newEntry, detail: e.target.value })}
                    placeholder="Brief description..."
                    className="w-full border border-[#DCDCD8] px-2.5 py-1.5 text-xs focus:outline-none"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddEntry(false)}
                      className="px-3 py-1 font-mono text-[10px] uppercase text-[#6E6E6A]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 bg-[#4A5560] px-3 py-1 font-mono text-[10px] uppercase text-white"
                    >
                      <Check className="h-3 w-3" /> Save
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-[#DCDCD8] border-b border-[#DCDCD8]">
                {filteredTimeline.map((entry) => (
                  <div key={entry.id} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                    <div className="sm:col-span-2 font-mono text-xs text-[#4A5560]">{entry.year}</div>
                    <div className="space-y-1 sm:col-span-10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-normal text-[#1A1A19]">{entry.title}</h4>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E6E6A]">
                          {entry.category}
                        </span>
                      </div>
                      <p className="font-mono text-[10px] text-[#6E6E6A]">{entry.org}</p>
                      <p className="pt-0.5 text-xs leading-relaxed text-[#4A4A46]">{entry.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* MINIMAL FOOTER                                                    */}
      {/* ================================================================= */}
      <footer className="border-t border-[#DCDCD8] bg-[#EFEFED] px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-[10px] tracking-[0.14em] text-[#6E6E6A] uppercase sm:flex-row">
          <span>© 2026 HSIEH KUN-LIN · Taipei</span>
          <div className="flex items-center gap-5">
            <span>IG: {profile.instagram}</span>
            <button
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1 underline-offset-4 transition hover:text-[#1A1A19] hover:underline"
            >
              <RotateCcw className="h-3 w-3" /> Reset Demo Data
            </button>
          </div>
        </div>
      </footer>

      {/* Editorial Project Presentation & Block Editor Modal */}
      {modalState && (
        <ProjectModal
          project={modalState.data}
          categoryLabel={modalState.category === 'arch' ? 'Architecture' : 'Interior'}
          onClose={() => setModalState(null)}
          onSave={handleSaveProject}
        />
      )}

      {/* True 3D Physical Hardcover Flipbook Modal */}
      {activeBook && (
        <FlipbookViewer
          book={activeBook}
          onClose={() => setActiveBookId(null)}
          onUpdateBook={(updated) =>
            setPhotoBooks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)))
          }
        />
      )}
    </div>
  );
}
