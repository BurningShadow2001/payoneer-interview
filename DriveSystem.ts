import { LeaveType } from "./Leave";
import { User } from "./User";

export class DriveSystem {
    private users: Map<number, User>;

    constructor() {
        this.users = new Map<number, User>();
    }

    registerUser(user: User): void {
        this.users.set(user.id, user);
    }

    getUser(userId: number): User | undefined {
        return this.users.get(userId);
    }

    linkChild(parentId: number, childId: number): boolean {
        const parent = this.users.get(parentId);
        const child = this.users.get(childId);
        if (!parent || !child) {
            return false;
        }

        const alreadyLinked = parent.child.some((childUser) => childUser.id === child.id);
        if (alreadyLinked) {
            return true;
        }

        parent.addChild(child);
        return true;
    }

    applyLeave(userId: number, leaveType: LeaveType, days: number): boolean {
        const user = this.users.get(userId);
        if (!user) {
            return false;
        }

        return user.applyLeave(leaveType, days);
    }

    requestChildLeave(parentId: number, childId: number, leaveType: LeaveType, days: number): boolean {
        const parent = this.users.get(parentId);
        if (!parent) {
            return false;
        }

        const linkedChild = parent.child.find((childUser) => childUser.id === childId);
        if (!linkedChild) {
            return false;
        }

        parent.requestLeaveForChild(childId, leaveType, days);
        return true;
    }

    approveChildLeave(parentId: number, requestIndex: number): boolean {
        const parent = this.users.get(parentId);
        if (!parent) {
            return false;
        }

        return parent.approveChildLeave(requestIndex);
    }

    getUserLeaveOutput(userId: number): string {
        const user = this.users.get(userId);
        if (!user) {
            return `User ${userId} not found`;
        }

        return user.seeLeavesBreakdown();
    }

    getUserLeaveOutputWithChildren(userId: number): string {
        const user = this.users.get(userId);
        if (!user) {
            return `User ${userId} not found`;
        }

        return user.seeLeavesWithChildren();
    }
}
