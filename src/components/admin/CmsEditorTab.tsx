import React, { useState } from 'react';
import {
  LayoutTemplate,
  FileText,
  Menu as MenuIcon,
  MessageSquareQuote,
  Phone,
  Megaphone,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DragDropImagePicker } from './DragDropImagePicker';
import { PageId } from '../../types';

type SubSection = 'hero' | 'sections' | 'nav' | 'testimonials' | 'announcements' | 'contact';

export const CmsEditorTab: React.FC = () => {
  const { cmsDraft, updateCmsDraft, saveDraftNow } = useApp();
  const [sub, setSub] = useState<SubSection>('hero');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const flash = (msg: string) => {
    saveDraftNow();
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="typo-h3 text-slate-900">Complete Website Content &amp; Navigation CMS</h2>
          <p className="typo-secondary text-slate-600 mt-1">
            Edit hero copy, slides, About &amp; Mission, testimonials, navigation menu, announcements, contact info, and section visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={() => flash('Saved all content edits to CMS Draft — click Publish Live when ready!')}
          className="px-4 py-2.5 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn flex items-center gap-2 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>Save All Draft Edits</span>
        </button>
      </div>

      {savedNotice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 typo-secondary font-medium flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200">
        {[
          { id: 'hero', label: 'Hero & Slides', icon: LayoutTemplate },
          { id: 'sections', label: 'About, Mission & Sections', icon: FileText },
          { id: 'nav', label: 'Navigation Menu', icon: MenuIcon },
          { id: 'testimonials', label: 'Farmer Testimonials', icon: MessageSquareQuote },
          { id: 'announcements', label: 'Banners & Alerts', icon: Megaphone },
          { id: 'contact', label: 'Contact & Footer', icon: Phone }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = sub === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSub(tab.id as SubSection)}
              className={`px-3.5 py-2 rounded-xl typo-caption font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                active ? 'bg-[#005930] text-white' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. HERO & SLIDES */}
      {sub === 'hero' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="typo-h4 text-slate-900">Homepage Hero Messaging &amp; Buttons</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="typo-label text-slate-700 block mb-1">Eyebrow Label</label>
                <input
                  type="text"
                  value={cmsDraft.heroEyebrow}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, heroEyebrow: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
              <div>
                <label className="typo-label text-slate-700 block mb-1">Primary Hero Headline (H1)</label>
                <input
                  type="text"
                  value={cmsDraft.heroHeadline}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, heroHeadline: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
            </div>
            <div>
              <label className="typo-label text-slate-700 block mb-1">Hero Description</label>
              <textarea
                rows={2}
                value={cmsDraft.heroSubheadline}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, heroSubheadline: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="typo-label text-slate-700 block mb-1">Primary CTA Button Text</label>
                <input
                  type="text"
                  value={cmsDraft.heroPrimaryCtaLabel}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, heroPrimaryCtaLabel: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
              <div>
                <label className="typo-label text-slate-700 block mb-1">Secondary CTA Button Text</label>
                <input
                  type="text"
                  value={cmsDraft.heroSecondaryCtaLabel}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, heroSecondaryCtaLabel: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Interactive Slides Editor */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="typo-h4 text-slate-900">Hero Carousel Slides ({cmsDraft.heroSlides.length})</h3>
              <button
                type="button"
                onClick={() =>
                  updateCmsDraft((prev) => ({
                    ...prev,
                    heroSlides: [
                      ...prev.heroSlides,
                      {
                        id: `slide-${Date.now()}`,
                        eyebrow: 'Luke Chukwunta International',
                        headlineTop: 'New Featured Highlight',
                        headlineBottom: 'Explore Services & Agro Palm',
                        subtitle: 'Describe the key highlight for visitors here.',
                        ctaLabel: 'Learn More',
                        ctaPage: 'services',
                        imageUrl: '/granoo-hero-field.jpg',
                        visible: true
                      }
                    ]
                  }))
                }
                className="px-3.5 py-2 rounded-xl bg-[#005930] text-white typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Slide
              </button>
            </div>

            <div className="space-y-4">
              {cmsDraft.heroSlides.map((slide, idx) => (
                <div key={slide.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="typo-label text-slate-900">Slide #{idx + 1}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateCmsDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id ? { ...s, visible: !s.visible } : s
                            )
                          }))
                        }
                        className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white typo-caption flex items-center gap-1 cursor-pointer"
                      >
                        {slide.visible ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                        <span>{slide.visible ? 'Published' : 'Hidden'}</span>
                      </button>
                      {cmsDraft.heroSlides.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateCmsDraft((prev) => ({
                              ...prev,
                              heroSlides: prev.heroSlides.filter((s) => s.id !== slide.id)
                            }))
                          }
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={slide.eyebrow}
                      onChange={(e) =>
                        updateCmsDraft((prev) => ({
                          ...prev,
                          heroSlides: prev.heroSlides.map((s) =>
                            s.id === slide.id ? { ...s, eyebrow: e.target.value } : s
                          )
                        }))
                      }
                      placeholder="Eyebrow"
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-900"
                    />
                    <input
                      type="text"
                      value={slide.headlineTop}
                      onChange={(e) =>
                        updateCmsDraft((prev) => ({
                          ...prev,
                          heroSlides: prev.heroSlides.map((s) =>
                            s.id === slide.id ? { ...s, headlineTop: e.target.value } : s
                          )
                        }))
                      }
                      placeholder="Headline Line 1"
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-900"
                    />
                    <input
                      type="text"
                      value={slide.headlineBottom}
                      onChange={(e) =>
                        updateCmsDraft((prev) => ({
                          ...prev,
                          heroSlides: prev.heroSlides.map((s) =>
                            s.id === slide.id ? { ...s, headlineBottom: e.target.value } : s
                          )
                        }))
                      }
                      placeholder="Headline Line 2"
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-900"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={slide.subtitle}
                    onChange={(e) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        heroSlides: prev.heroSlides.map((s) =>
                          s.id === slide.id ? { ...s, subtitle: e.target.value } : s
                        )
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-900"
                  />
                  <DragDropImagePicker
                    label="Slide Image (Drag & drop or choose from Media Library)"
                    category="Hero & Banners"
                    value={slide.imageUrl || ''}
                    onChange={(url) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        heroSlides: prev.heroSlides.map((s) =>
                          s.id === slide.id ? { ...s, imageUrl: url } : s
                        )
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. ABOUT, MISSION, VISION, OVERVIEW & VISIBILITY */}
      {sub === 'sections' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="typo-h4 text-slate-900">Homepage Section Visibility Controls</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(
                [
                  ['hero', 'Hero Showcase'],
                  ['overview', 'Who We Are & CEO Quote'],
                  ['featuredBanner', 'Featured Spotlight Banner'],
                  ['whoWeServe', 'Who We Serve'],
                  ['thematicAreas', 'Six Thematic Areas'],
                  ['productsAcrossSectors', 'Products Across Sectors'],
                  ['testimonials', 'Farmer Testimonials'],
                  ['newsMedia', 'News & Farm Gallery'],
                  ['bottomCta', 'Bottom Contact CTA']
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer"
                >
                  <span className="typo-caption font-semibold text-slate-800">{label}</span>
                  <input
                    type="checkbox"
                    checked={cmsDraft.publishedSections[key]}
                    onChange={(e) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        publishedSections: {
                          ...prev.publishedSections,
                          [key]: e.target.checked
                        }
                      }))
                    }
                    className="w-4 h-4 accent-[#005930]"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="typo-h4 text-slate-900">Overview, CEO Message, Mission &amp; Vision</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="typo-label text-slate-700 block mb-1">Overview Heading</label>
                <input
                  type="text"
                  value={cmsDraft.overviewHeading}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, overviewHeading: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
              <div>
                <label className="typo-label text-slate-700 block mb-1">CEO Quote</label>
                <input
                  type="text"
                  value={cmsDraft.ceoQuote}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, ceoQuote: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
            </div>
            <div>
              <label className="typo-label text-slate-700 block mb-1">Overview Paragraph</label>
              <textarea
                rows={3}
                value={cmsDraft.overviewParagraph}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, overviewParagraph: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="typo-label text-slate-700 block mb-1">Our Mission</label>
                <textarea
                  rows={3}
                  value={cmsDraft.aboutMission}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, aboutMission: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
              <div>
                <label className="typo-label text-slate-700 block mb-1">Our Vision</label>
                <textarea
                  rows={3}
                  value={cmsDraft.aboutVision}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({ ...prev, aboutVision: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="typo-h4 text-slate-900">Featured Programme Spotlight Banner</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={cmsDraft.featuredBannerTitle}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, featuredBannerTitle: e.target.value }))
                }
                placeholder="Banner Title"
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
              <input
                type="text"
                value={cmsDraft.featuredBannerEyebrow}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, featuredBannerEyebrow: e.target.value }))
                }
                placeholder="Eyebrow Label"
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
            <textarea
              rows={2}
              value={cmsDraft.featuredBannerDesc}
              onChange={(e) =>
                updateCmsDraft((prev) => ({ ...prev, featuredBannerDesc: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
            />
            <DragDropImagePicker
              label="Spotlight Banner Image"
              category="Hero & Banners"
              value={cmsDraft.featuredBannerImage}
              onChange={(url) =>
                updateCmsDraft((prev) => ({ ...prev, featuredBannerImage: url }))
              }
            />
          </div>
        </div>
      )}

      {/* 3. NAVIGATION MENU MANAGER */}
      {sub === 'nav' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="typo-h4 text-slate-900">Header Navigation Links ({cmsDraft.navLinks.length})</h3>
            <button
              type="button"
              onClick={() =>
                updateCmsDraft((prev) => ({
                  ...prev,
                  navLinks: [
                    ...prev.navLinks,
                    {
                      id: `nav-${Date.now()}`,
                      label: 'New Page Link',
                      pageId: 'contact',
                      visible: true,
                      order: prev.navLinks.length + 1
                    }
                  ]
                }))
              }
              className="px-3.5 py-2 rounded-xl bg-[#005930] text-white typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Nav Link
            </button>
          </div>

          <div className="space-y-3">
            {cmsDraft.navLinks.map((link, idx) => (
              <div key={link.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      updateCmsDraft((prev) => {
                        const copy = [...prev.navLinks];
                        [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                        return { ...prev, navLinks: copy.map((l, i) => ({ ...l, order: i + 1 })) };
                      })
                    }
                    className="p-1.5 rounded border border-slate-300 bg-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === cmsDraft.navLinks.length - 1}
                    onClick={() =>
                      updateCmsDraft((prev) => {
                        const copy = [...prev.navLinks];
                        [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                        return { ...prev, navLinks: copy.map((l, i) => ({ ...l, order: i + 1 })) };
                      })
                    }
                    className="p-1.5 rounded border border-slate-300 bg-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <input
                  type="text"
                  value={link.label}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.map((l) =>
                        l.id === link.id ? { ...l, label: e.target.value } : l
                      )
                    }))
                  }
                  className="flex-1 min-w-[140px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white typo-secondary text-slate-900"
                />

                <select
                  value={link.pageId}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.map((l) =>
                        l.id === link.id ? { ...l, pageId: e.target.value as PageId } : l
                      )
                    }))
                  }
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white typo-caption text-slate-800"
                >
                  <option value="home">home</option>
                  <option value="about">about</option>
                  <option value="agriculture">agriculture</option>
                  <option value="fertilizer">fertilizer</option>
                  <option value="services">services</option>
                  <option value="products">products</option>
                  <option value="farmers">farmers</option>
                  <option value="projects">projects</option>
                  <option value="programmes">programmes</option>
                  <option value="research">research</option>
                  <option value="news">news</option>
                  <option value="careers">careers</option>
                  <option value="contact">contact</option>
                </select>

                <button
                  type="button"
                  onClick={() =>
                    updateCmsDraft((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.map((l) =>
                        l.id === link.id ? { ...l, visible: !l.visible } : l
                      )
                    }))
                  }
                  className={`px-2.5 py-1.5 rounded-lg border typo-caption cursor-pointer flex items-center gap-1 ${
                    link.visible
                      ? 'bg-emerald-50 border-emerald-200 text-[#005930]'
                      : 'bg-slate-200 border-slate-300 text-slate-600'
                  }`}
                >
                  {link.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{link.visible ? 'Visible' : 'Hidden'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateCmsDraft((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.filter((l) => l.id !== link.id)
                    }))
                  }
                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. FARMER TESTIMONIALS */}
      {sub === 'testimonials' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="typo-h4 text-slate-900">Farmer &amp; Client Testimonials</h3>
            <button
              type="button"
              onClick={() =>
                updateCmsDraft((prev) => ({
                  ...prev,
                  testimonials: [
                    ...prev.testimonials,
                    {
                      id: `test-${Date.now()}`,
                      name: 'Partner Farmer Name',
                      roleOrFarm: 'Commercial Oil Palm Grower',
                      location: 'Enugu State',
                      quote: 'Verified F1 Hybrid Tenera seedlings delivered on schedule.',
                      metrics: '500 Seedlings · 98% Survival',
                      image: '/images/gallery/IMG_0183.jpg',
                      visible: true
                    }
                  ]
                }))
              }
              className="px-3.5 py-2 rounded-xl bg-[#005930] text-white typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Testimonial
            </button>
          </div>

          <div className="space-y-4">
            {cmsDraft.testimonials.map((item) => (
              <div key={item.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        testimonials: prev.testimonials.map((t) =>
                          t.id === item.id ? { ...t, name: e.target.value } : t
                        )
                      }))
                    }
                    className="font-semibold typo-card-title text-slate-900 bg-white px-3 py-1.5 rounded-lg border border-slate-300"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateCmsDraft((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.map((t) =>
                            t.id === item.id ? { ...t, visible: !t.visible } : t
                          )
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white typo-caption cursor-pointer"
                    >
                      {item.visible ? 'Published' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateCmsDraft((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.filter((t) => t.id !== item.id)
                        }))
                      }
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={item.roleOrFarm}
                    onChange={(e) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        testimonials: prev.testimonials.map((t) =>
                          t.id === item.id ? { ...t, roleOrFarm: e.target.value } : t
                        )
                      }))
                    }
                    placeholder="Role / Farm"
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-800"
                  />
                  <input
                    type="text"
                    value={item.location}
                    onChange={(e) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        testimonials: prev.testimonials.map((t) =>
                          t.id === item.id ? { ...t, location: e.target.value } : t
                        )
                      }))
                    }
                    placeholder="Location"
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-800"
                  />
                  <input
                    type="text"
                    value={item.metrics}
                    onChange={(e) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        testimonials: prev.testimonials.map((t) =>
                          t.id === item.id ? { ...t, metrics: e.target.value } : t
                        )
                      }))
                    }
                    placeholder="Metrics badge"
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-800"
                  />
                </div>
                <textarea
                  rows={2}
                  value={item.quote}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.map((t) =>
                        t.id === item.id ? { ...t, quote: e.target.value } : t
                      )
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-800"
                />
                <DragDropImagePicker
                  label="Testimonial Photo"
                  category="Farm & Nursery"
                  value={item.image}
                  onChange={(url) =>
                    updateCmsDraft((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.map((t) =>
                        t.id === item.id ? { ...t, image: url } : t
                      )
                    }))
                  }
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. BANNERS & ANNOUNCEMENTS */}
      {sub === 'announcements' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="typo-h4 text-slate-900">Top Announcement Banners</h3>
            <button
              type="button"
              onClick={() =>
                updateCmsDraft((prev) => ({
                  ...prev,
                  announcements: [
                    ...prev.announcements,
                    {
                      id: `ann-${Date.now()}`,
                      title: 'Seasonal Seedling Dispatch',
                      message: 'New batch of F1 Hybrid Tenera seedlings & NPK fertilizers available now.',
                      ctaLabel: 'Order Now',
                      ctaPage: 'agriculture',
                      active: true,
                      variant: 'emerald'
                    }
                  ]
                }))
              }
              className="px-3.5 py-2 rounded-xl bg-[#005930] text-white typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Banner
            </button>
          </div>

          <div className="space-y-3">
            {cmsDraft.announcements.map((ann) => (
              <div key={ann.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={ann.title}
                    onChange={(e) =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        announcements: prev.announcements.map((a) =>
                          a.id === ann.id ? { ...a, title: e.target.value } : a
                        )
                      }))
                    }
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white typo-label text-slate-900 flex-1"
                  />
                  <label className="inline-flex items-center gap-1.5 cursor-pointer typo-caption font-semibold text-slate-800">
                    <input
                      type="checkbox"
                      checked={ann.active}
                      onChange={(e) =>
                        updateCmsDraft((prev) => ({
                          ...prev,
                          announcements: prev.announcements.map((a) =>
                            a.id === ann.id ? { ...a, active: e.target.checked } : a
                          )
                        }))
                      }
                      className="accent-[#005930]"
                    />
                    Active on Site
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      updateCmsDraft((prev) => ({
                        ...prev,
                        announcements: prev.announcements.filter((a) => a.id !== ann.id)
                      }))
                    }
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={ann.message}
                  onChange={(e) =>
                    updateCmsDraft((prev) => ({
                      ...prev,
                      announcements: prev.announcements.map((a) =>
                        a.id === ann.id ? { ...a, message: e.target.value } : a
                      )
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white typo-caption text-slate-800"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. CONTACT INFO & FOOTER */}
      {sub === 'contact' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="typo-h4 text-slate-900">Contact Information, Footer &amp; Bottom CTA</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="typo-label text-slate-700 block mb-1">Brand / Company Name</label>
              <input
                type="text"
                value={cmsDraft.brandName}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, brandName: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
            <div>
              <label className="typo-label text-slate-700 block mb-1">Phone / WhatsApp Order Desk</label>
              <input
                type="text"
                value={cmsDraft.contactWhatsapp}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({
                    ...prev,
                    contactWhatsapp: e.target.value,
                    contactPhone: e.target.value
                  }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900 tabular-nums"
              />
            </div>
            <div>
              <label className="typo-label text-slate-700 block mb-1">Official Email Address</label>
              <input
                type="email"
                value={cmsDraft.contactEmail}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, contactEmail: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
            <div>
              <label className="typo-label text-slate-700 block mb-1">Headquarters &amp; Nursery Address</label>
              <input
                type="text"
                value={cmsDraft.contactAddress}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, contactAddress: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="typo-label text-slate-700 block mb-1">Footer Tagline Description</label>
            <textarea
              rows={2}
              value={cmsDraft.footerDescription}
              onChange={(e) =>
                updateCmsDraft((prev) => ({ ...prev, footerDescription: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="typo-label text-slate-700 block mb-1">Footer Copyright Text</label>
              <input
                type="text"
                value={cmsDraft.footerCopyright}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, footerCopyright: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
            <div>
              <label className="typo-label text-slate-700 block mb-1">Bottom CTA Heading</label>
              <input
                type="text"
                value={cmsDraft.bottomCtaHeading}
                onChange={(e) =>
                  updateCmsDraft((prev) => ({ ...prev, bottomCtaHeading: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 typo-secondary text-slate-900"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
