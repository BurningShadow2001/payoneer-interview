import { Leave, LeaveRequest, LeaveType } from "./Leave";
import { RequestManager } from "./Request";

export class User {
    id: number;
    leaves: Leave[];

    child: User[];
    requests: LeaveRequest[];
    childRequests: LeaveRequest[];
    requestManager: RequestManager;

    constructor(id: number, leaves: Leave[] = [], child: User[] = []) {
        this.id = id;
        this.leaves = leaves;
        this.child = child;
        this.requestManager = new RequestManager();
        this.requests = this.requestManager.requests;
        this.childRequests = this.requestManager.childRequests;
    }

    addChild(childUser: User): void {
        this.child.push(childUser);
    }

    addLeave(leave: Leave): void {
        this.leaves.push(leave);
    }

    applyLeave(leaveType: LeaveType, days: number): boolean {
        if (this.leaves.length === 0) {
            return false;
        }

        let applied = false;
        for (const leave of this.leaves) {
            if (leaveType === "casual") {
                applied = leave.useCasualLeave(days);
            } else if (leaveType === "regular") {
                applied = leave.useRegularLeave(days);
            } else {
                applied = leave.useParentalLeave(days);
            }

            if (applied) {
                return true;
            }
        }

        return false;
    }

    requestLeaveForChild(childId: number, leaveType: LeaveType, days: number): void {
        this.requestManager.requestLeaveForChild(childId, leaveType, days);
    }

    approveChildLeave(requestIndex: number): boolean {
        return this.requestManager.approveChildLeave(this.child, requestIndex);
    }

    seeLeavesBreakdown(): string {
        if (this.leaves.length === 0) {
            return `User ${this.id}: no leaves`;
        }

        const lines = this.leaves.map(
            (leave, index) =>
                `Leave ${index + 1} - casual: ${leave.totalCasualLeaves}, regular: ${leave.totalRegularLeaves}, parental: ${leave.parentalLeave}`
        );

        return `User ${this.id}: ${lines.join("; ")}`;
    }

    seeChildLeaves(indent = 2): string {
        if (this.child.length === 0) {
            return `${" ".repeat(indent)}No child users`;
        }

        const childLines: string[] = [];
        for (const childUser of this.child) {
            childLines.push(`${" ".repeat(indent)}${childUser.seeLeavesBreakdown()}`);
            if (childUser.child.length > 0) {
                childLines.push(childUser.seeChildLeaves(indent + 2));
            }
        }

        return childLines.join("\n");
    }

    seeLeavesWithChildren(): string {
        const own = this.seeLeavesBreakdown();
        const children = this.seeChildLeaves();
        return `${own}\n${children}`;
    }
}