import { Leave, LeaveType } from "./Leave";
import { User } from "./User";

export class DriverSystem {
    private users: Map<number, User>;

    constructor() {
        this.users = new Map<number, User>();
    }

    addUserToSystem(user: User): void {
        this.users.set(user.id, user);
    }

    removeUserFromSystem(userId: number): boolean {
        return this.users.delete(userId);
    }

    assignChildToManager(managerId: number, childId: number): boolean {
        const manager = this.users.get(managerId);
        const child = this.users.get(childId);
        if (!manager || !child) {
            return false;
        }

        const alreadyAssigned = manager.child.some((childUser) => childUser.id === childId);
        if (!alreadyAssigned) {
            manager.addChild(child);
        }

        return true;
    }

    removeChildFromManager(managerId: number, childId: number): boolean {
        const manager = this.users.get(managerId);
        if (!manager) {
            return false;
        }

        const initialLength = manager.child.length;
        manager.child = manager.child.filter((childUser) => childUser.id !== childId);
        return manager.child.length < initialLength;
    }

    applyLeave(userId: number, leaveType: LeaveType, days: number): boolean {
        const user = this.users.get(userId);
        if (!user) {
            return false;
        }

        return user.applyLeave(leaveType, days);
    }

    requestChildLeave(managerId: number, childId: number, leaveType: LeaveType, days: number): boolean {
        const manager = this.users.get(managerId);
        if (!manager) {
            return false;
        }

        const isChildMapped = manager.child.some((childUser) => childUser.id === childId);
        if (!isChildMapped) {
            return false;
        }

        manager.requestLeaveForChild(childId, leaveType, days);
        return true;
    }

    approveChildLeaveApplication(managerId: number, requestIndex: number): boolean {
        const manager = this.users.get(managerId);
        if (!manager) {
            return false;
        }

        return manager.approveChildLeave(requestIndex);
    }

    addLeaveAtMonthEnd(casual = 1, regular = 1): void {
        for (const user of this.users.values()) {
            if (user.leaves.length === 0) {
                user.addLeave(new Leave(casual, regular, 0));
                continue;
            }

            user.leaves[0].addAdditionalCasualLeaves(casual);
            user.leaves[0].addAdditionalRegularLeaves(regular);
        }
    }

    clearLeavesAtYearEnd(): void {
        for (const user of this.users.values()) {
            for (const leave of user.leaves) {
                leave.casualLeaves = 0;
                leave.regularLeaves = 0;
                leave.parentalLeave = 0;
                leave.additionalCasualLeaves = 0;
                leave.additionalRegularLeaves = 0;
            }
        }
    }

    getUserLeaves(userId: number): string {
        const user = this.users.get(userId);
        if (!user) {
            return `User ${userId} not found`;
        }

        return user.seeLeavesBreakdown();
    }

    getUserLeavesWithChildren(userId: number): string {
        const user = this.users.get(userId);
        if (!user) {
            return `User ${userId} not found`;
        }

        return user.seeLeavesWithChildren();
    }
}

export class driver extends DriverSystem {}