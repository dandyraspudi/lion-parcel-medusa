import { AccountController } from "@/app/ui/controllers/AccountController";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";

export const permissionBulkBooking = () => {

    return {
        idAccount: AccountController.accountData.account_id,
        permissionPos: AccountController.accountData.isPosAccount,
        permissionClient: AccountController.accountData.isAllClient,
        permissionInternal: AccountController.accountData.isInternalAccount,
        permissionPosClient: FlagsPermissionBooking.permission_booking_create_for_corporate.isEnabled()
    }
}