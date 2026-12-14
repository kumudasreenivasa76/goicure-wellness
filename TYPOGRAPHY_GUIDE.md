# Uniform Typography System

This document provides the standardized typography classes to use across all pages.

## Typography Classes

### 1. Section Headers (Main Page Titles)
**Class**: `.section-header`
**Usage**: Main section titles like "Why Choose Us", "Our Services", "Featured Retreats"
```tsx
<h2 className="section-header">Featured Wellness Retreats</h2>
```
**Size**: 3xl (mobile) → 4xl (tablet) → 5xl (desktop)

---

### 2. Section Sub-headers (Section Descriptions)
**Class**: `.section-subheader`
**Usage**: Subtitle or description text under section headers
```tsx
<p className="section-subheader">Discover transformative experiences tailored to your wellness goals</p>
```
**Size**: lg (mobile) → xl (tablet) → 2xl (desktop)

---

### 3. Content Titles (Content Block Titles)
**Class**: `.content-title`
**Usage**: Titles within content sections, feature titles
```tsx
<h3 className="content-title">Ayurvedic Healing</h3>
```
**Size**: xl (mobile) → 2xl (tablet) → 3xl (desktop)

---

### 4. Content Text (Body Copy)
**Class**: `.content-text`
**Usage**: Main body text, paragraphs, descriptions
```tsx
<p className="content-text">Experience holistic wellness through ancient practices...</p>
```
**Size**: base (mobile) → lg (desktop)

---

### 5. Card/Tile Box Titles
**Class**: `.card-title`
**Usage**: Titles in cards, boxes, tiles, grid items
```tsx
<h4 className="card-title">Mountain Retreat</h4>
```
**Size**: lg (mobile) → xl (tablet) → 2xl (desktop)

---

### 6. Card/Tile Box Text
**Class**: `.card-text`
**Usage**: Text inside cards, boxes, tiles
```tsx
<p className="card-text">7 days of mindfulness in the Swiss Alps</p>
```
**Size**: sm (mobile) → base (desktop)

---

### 7. Labels & Tags
**Class**: `.label-text`
**Usage**: Small labels, tags, badges, categories
```tsx
<span className="label-text">Featured</span>
```
**Size**: xs (mobile) → sm (desktop)

---

### 8. Button Text
**Class**: `.button-text`
**Usage**: Text within buttons
```tsx
<button className="button-text">Book Now</button>
```
**Size**: sm (mobile) → base (desktop)

---

## Quick Reference

| Element Type | Class Name | Mobile | Tablet | Desktop |
|--------------|------------|---------|---------|----------|
| Section Headers | `.section-header` | 3xl | 4xl | 5xl |
| Section Sub-headers | `.section-subheader` | lg | xl | 2xl |
| Content Titles | `.content-title` | xl | 2xl | 3xl |
| Content Text | `.content-text` | base | lg | lg |
| Card Titles | `.card-title` | lg | xl | 2xl |
| Card Text | `.card-text` | sm | base | base |
| Labels | `.label-text` | xs | sm | sm |
| Buttons | `.button-text` | sm | base | base |

---

## Font Families

- **Cormorant**: Used for headers and titles (elegant serif)
- **Inter**: Used for body text and UI elements (modern sans-serif)

---

## Example Usage in a Section

```tsx
<section className="py-16">
  <div className="container">
    {/* Section Header */}
    <h2 className="section-header text-center mb-4">
      Featured Wellness Retreats
    </h2>
    
    {/* Section Subheader */}
    <p className="section-subheader text-center mb-12">
      Discover transformative experiences tailored to your wellness goals
    </p>
    
    {/* Content Grid */}
    <div className="grid md:grid-cols-3 gap-8">
      {/* Card */}
      <div className="card">
        <h3 className="card-title mb-3">Mountain Yoga Retreat</h3>
        <p className="card-text mb-4">
          Experience 7 days of mindfulness and healing in the Swiss Alps
        </p>
        <span className="label-text">Trending</span>
      </div>
    </div>
  </div>
</section>
```

---

## Migration Steps

To update existing pages:

1. **Find Section Headers**: Replace with `.section-header`
2. **Find Section Subtitles**: Replace with `.section-subheader`
3. **Find Content Titles**: Replace with `.content-title`
4. **Find Body Text**: Replace with `.content-text`
5. **Find Card/Box Titles**: Replace with `.card-title`
6. **Find Card/Box Text**: Replace with `.card-text`

---

## Benefits

✅ **Consistency**: Same sizes across all pages
✅ **Responsive**: Automatically scales for mobile/tablet/desktop
✅ **Maintainable**: Update one class to update everywhere
✅ **Professional**: Harmonious typography hierarchy
