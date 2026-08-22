/**
 * Barrel export for all UI primitives and feedback components.
 * Import from '@/components/ui' instead of individual file paths.
 */

// Core primitives
export { Avatar } from './Avatar.jsx';
export { Badge } from './Badge.jsx';
export { Breadcrumb } from './Breadcrumb.jsx';
export { Button } from './Button.jsx';
export { Card, CardHeader, CardBody, CardFooter } from './Card.jsx';
export { ConfirmationDialog } from './ConfirmationDialog.jsx';
export { DatePicker } from './DatePicker.jsx';
export { Drawer } from './Drawer.jsx';
export { Dropdown } from './Dropdown.jsx';
export { Input } from './Input.jsx';
export { Modal } from './Modal.jsx';
export { Pagination } from './Pagination.jsx';
export { SearchInput } from './SearchInput.jsx';
export { Select } from './Select.jsx';
export { Skeleton } from './Skeleton.jsx';
export { Tabs } from './Tabs.jsx';
export { Textarea } from './Textarea.jsx';
export { Tooltip } from './Tooltip.jsx';

// Toast system
export { ToastProvider, useToast } from './ToastContext.jsx';

// Skeleton layouts
export {
  CardSkeleton,
  ListSkeleton,
  ItinerarySkeleton,
  DashboardSkeleton,
  ProfileSkeleton,
  ChartSkeleton,
  SearchResultsSkeleton,
} from './SkeletonLayouts.jsx';

// Feedback states
export { EmptyState } from './EmptyState.jsx';
export { ErrorState } from './ErrorState.jsx';
