# Rollout to Unleash Migration Guide

This guide provides step-by-step instructions for migrating from Rollout feature flags to Unleash, implementing dual flag systems (FCS and BCS) in the medusa project.

Confluence links:
- migration gude [here](https://lionparcel.atlassian.net/wiki/spaces/PRIN/pages/2065072129/Migration+guide+Rollout+to+Unleash?atlOrigin=eyJpIjoiZjAwMGM3OWY2YmQwNGVlZTk4M2Q3YTY3MjlhNmZmM2QiLCJwIjoiYyJ9)
- cara setup unleash dashboard [here](https://lionparcel.atlassian.net/wiki/spaces/PRIN/pages/2064613378/Unleash+Dashboard+Configuration?atlOrigin=eyJpIjoiOGYxMDcxMWE2MmM2NGU3NGEwNTE5M2Q1ZWI2ZWI1NWUiLCJwIjoiYyJ9)

## Overview

We are transitioning from Rollout to Unleash with a dual flagging system:

- **FCS (Feature Control System)**: Boolean flags for enabling/disabling features
- **BCS (Business Control System)**: Value-based flags for business logic (numbers, strings, JSON)

## System Architecture

### Core Files Structure

```
src/feature-flags/
├── unleash/
│   └── index.ts              # Main Unleash utilities and client setup
├── unleash-context-sync.ts   # Global context management
└── flag-{module}/
    └── index.ts              # Module-specific flag definitions
```

### Flag System Types

1. **FCS Flags** (Feature Control System)
   - Boolean values (true/false)
   - Used for feature toggles
   - Dashboard: `dashboard-fcs-genesis-dev.lionparcel.com`

2. **BCS Flags** (Business Control System)
   - Value-based flags (strings, numbers, JSON)
   - Used for business logic configuration
   - Dashboard: `dashboard-bcs-genesis-dev.lionparcel.com`

## Migration Steps

### Step 1: Understanding the Unleash Setup

The main Unleash utilities are located in `src/feature-flags/unleash/index.ts` which provides:

- Dual client configuration (FCS and BCS)
- Reactive state management for Vue.js
- Flag classes (`Flag`, `StringFlag`, `NumberFlag`, `JSONFlag`)
- Context management functions

### Step 2: Module Migration Pattern

Follow the pattern demonstrated in `src/feature-flags/flag-booking/index.ts`:

```typescript
import * as Rox from "rox-browser";
import { FcsFlag } from "../unleash";

// 1. Keep existing Rollout flags
const RoxPermissionBooking = {
  permission_booking_enable: new Rox.Flag(false),
  permission_booking_create_for_corporate: new Rox.Flag(false),
  // ... other Rollout flags
};

// 2. Define Unleash equivalents
const FcsPermissionBooking = {
  permission_booking_create_for_corporate: new FcsFlag.Flag(false),
  // Add more flags as needed
};
const BcsPermissionBooking = {
  adjust_recipient_prefix_stt: new FcsFlag.Flag("90LP,XXX"),
  // Add more flags as needed
};

// 3. Combine both systems
export const FlagsPermissionBooking = {
  ...RoxPermissionBooking,
  ...FcsPermissionBooking,
};

// 4. Register both flag systems
export function initFlagsPermissionBooking() {
  Rox.register("featureBooking", RoxPermissionBooking);
  FcsFlag.register("featureBooking", FcsPermissionBooking);
}
```

### Step 3: Flag Type Usage

#### FCS Flags (Boolean Features)
```typescript
// For feature toggles
const FcsFlags = {
  enable_new_ui: new FcsFlag.Flag(false),
  enable_advanced_search: new FcsFlag.Flag(true),
};
```

#### BCS Flags (Business Logic Values)
```typescript
import { BcsFlag } from "../unleash";

// For configuration values
const BcsFlags = {
  max_shipment_weight: new BcsFlag.NumberFlag(100),
  api_endpoint_url: new BcsFlag.StringFlag("https://api.default.com"),
  feature_config: new BcsFlag.JSONFlag({ timeout: 5000 }),
};
```

### Step 4: Context Management

Global context is managed in `src/feature-flags/unleash-context-sync.ts`:

```typescript
import { updateUnleashContext } from '@/feature-flags/unleash/index';

// Update context with user data
export const updateUnleashWithAccountData = () => {
  const context = {
    email: AccountController.accountData.email,
    role_type: AccountController.accountData.role_type,
    account_type: AccountController.accountData.account_type,
    // ... other context fields
  };

  updateUnleashContext(context);
};
```

### Step 5: Using Flags in Components

#### Vue.js Component Usage
#### Direct Flag Usage
```typescript
// Import flags directly
import { FlagsPermissionBooking } from '@/feature-flags/flag-booking';

// Use boolean flags
get isFeatureEnabled() {
  return FlagsPermissionBooking.permission_booking_enable.isEnabled()
}
```

## Migration Checklist

### Pre-Migration
- [ ] Identify all Rollout flags in your module
- [ ] Categorize flags as FCS (boolean) or BCS (value-based)
- [ ] Plan flag naming convention following namespace pattern

### During Migration
- [ ] Create new flag definitions using Unleash classes
- [ ] Maintain backward compatibility with Rollout flags
- [ ] Register both flag systems in module initialization
- [ ] Update context if needed for targeting rules

### Post-Migration Testing
- [ ] Verify flags work in development environment
- [ ] Test flag toggling via Unleash dashboards
- [ ] Confirm context-based targeting works correctly
- [ ] Validate fallback to default values

### Cleanup (Future)
- [ ] Monitor usage analytics
- [ ] Remove Rollout dependencies when confident
- [ ] Clean up duplicate flag registrations

## Environment Configuration

Ensure these environment variables are set:

```bash
# FCS Configuration
VUE_APP_FCS_OPENFEATURE_URL=your_fcs_unleash_url
VUE_APP_FCS_OPENFEATURE_CLIENT_KEY=your_fcs_client_key
VUE_APP_FCS_OPENFEATURE_APP_NAME=your_app_name

# BCS Configuration
VUE_APP_BCS_OPENFEATURE_URL=your_bcs_unleash_url
VUE_APP_BCS_OPENFEATURE_CLIENT_KEY=your_bcs_client_key
VUE_APP_BCS_OPENFEATURE_APP_NAME=your_app_name
```

## Dashboard Access

- **FCS Dashboard**: `dashboard-fcs-genesis-dev.lionparcel.com`
- **BCS Dashboard**: `dashboard-bcs-genesis-dev.lionparcel.com`

## Best Practices

1. **Naming Convention**: Use descriptive, hierarchical names like `module.feature.action`
2. **Default Values**: Always provide sensible defaults for flags
3. **Context Updates**: Keep context fresh for accurate targeting
4. **Gradual Migration**: Migrate module by module, maintaining dual systems
5. **Testing**: Test both enabled and disabled states thoroughly

## Troubleshooting

### Common Issues

1. **Flags not updating**: Check if context is being updated properly
2. **Missing environment variables**: Verify all required env vars are set
3. **Naming conflicts**: Ensure flag names are unique within namespaces

### Debug Tools

Use the reactive state for debugging:
```typescript
// Access current state
console.log(this.$unleashState.fcstoggles);
console.log(this.$unleashState.bcstoggles);
```

## Support

For questions or issues during migration:
- Check the Unleash documentation
- Review existing migration examples in `flag-booking` module
- Consult the team lead for complex scenarios