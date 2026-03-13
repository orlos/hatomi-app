# Animals Form - Multi-Step Registration

## Overview

Multi-step wizard for registering new animals with a premium, mobile-first design.

## Form Steps

### Step 1: Identification
**Required:** Identifier  
**Optional:** Name, Photo

- Unique identifier validation (alphanumeric, max 20 chars)
- Optional friendly name
- Photo picker (camera/gallery upload)

### Step 2: Basic Information
**Required:** Sex, Birth Date, Origin  
**Optional:** Breed, Acquisition Date

- Sex selector (visual buttons with emojis)
- Date picker for birth date
- Live age calculator
- Breed dropdown (14 cattle breeds)
- Origin selector (born vs purchased)
- Conditional acquisition date for purchased animals

### Step 3: Location
**Required:** Farm  
**Optional:** Pasture, Herd, Notes

- Farm selector (required)
- Dependent dropdowns for pasture/herd based on farm
- Notes textarea for additional observations

### Step 4: Review
- Complete summary of all entered data
- Organized in collapsible sections
- Submit button with loading state

## Features

### Progress Tracking
- Visual progress bar showing % completion
- Step indicators with checkmarks for completed steps
- Current step highlighting

### Validation
- Client-side validation at each step
- Cannot proceed without required fields
- Real-time error messages
- Business rules enforced (date ranges, identifier format)

### Navigation
- Back button at all steps
- Cancel returns to animals list
- Cannot skip steps
- Form state persists across steps

### UX Design
- Mobile-first responsive layout
- Large touch targets (44x44px minimum)
- Visual feedback for selections
- Emoji icons for visual clarity
- Smooth transitions between steps
- Loading state during submission

## Components

```
features/animals/components/form-steps/
├── step-identification.tsx   # Step 1
├── step-basic-info.tsx       # Step 2
├── step-location.tsx         # Step 3
└── step-review.tsx           # Step 4
```

## Usage

```typescript
import { useRouter } from 'next/navigation'
import { useCreateAnimal } from '@/features/animals/hooks/use-animal-mutations'

const router = useRouter()
const createAnimal = useCreateAnimal()

const handleSubmit = async () => {
  const animal = await createAnimal.mutateAsync(formData)
  router.push(`/animals/${animal.id}`)
}
```

## Data Flow

1. User fills Step 1 → `formData` updated → validation → next step
2. User fills Step 2 → `formData` updated → validation → next step
3. User fills Step 3 → `formData` updated → validation → next step
4. User reviews Step 4 → submits → API call → redirect to detail

## API Integration

- Uses `useCreateAnimal` mutation hook
- Optimistic updates with rollback
- Toast notifications on success/error
- Automatic cache invalidation
- Navigation to detail page on success

## Future Enhancements

- [ ] Photo upload to S3
- [ ] Multiple photo support (max 3)
- [ ] Genealogy step (parent picker)
- [ ] Real farm/pasture/herd data integration
- [ ] Draft saving (auto-save to localStorage)
- [ ] Photo compression preview
- [ ] QR code scanning for identifier
