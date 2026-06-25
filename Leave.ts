export type LeaveType = "casual" | "regular" | "parental";

export class LeaveRequest {
    childId: number;
    leaveType: LeaveType;
    days: number;
    approved: boolean;

    constructor(childId: number, leaveType: LeaveType, days: number) {
        this.childId = childId;
        this.leaveType = leaveType;
        this.days = days;
        this.approved = false;
    }
}

export class Leave {
    casualLeaves: number;
    regularLeaves: number;
    parentalLeave: number;

    additionalCasualLeaves: number;
    additionalRegularLeaves: number;

    constructor(
        casualLeaves = 0,
        regularLeaves = 0,
        parentalLeave = 0,
        additionalCasualLeaves = 0,
        additionalRegularLeaves = 0
    ) {
        this.casualLeaves = casualLeaves;
        this.regularLeaves = regularLeaves;
        this.parentalLeave = parentalLeave;
        this.additionalCasualLeaves = additionalCasualLeaves;
        this.additionalRegularLeaves = additionalRegularLeaves;
    }

    get totalCasualLeaves(): number {
        return this.casualLeaves + this.additionalCasualLeaves;
    }

    get totalRegularLeaves(): number {
        return this.regularLeaves + this.additionalRegularLeaves;
    }

    addAdditionalCasualLeaves(days: number): void {
        this.additionalCasualLeaves += days;
    }

    addAdditionalRegularLeaves(days: number): void {
        this.additionalRegularLeaves += days;
    }

    useCasualLeave(days: number): boolean {
        if (days <= this.casualLeaves) {
            this.casualLeaves -= days;
            return true;
        }

        const remaining = days - this.casualLeaves;
        if (remaining <= this.additionalCasualLeaves) {
            this.casualLeaves = 0;
            this.additionalCasualLeaves -= remaining;
            return true;
        }

        return false;
    }

    useRegularLeave(days: number): boolean {
        if (days <= this.regularLeaves) {
            this.regularLeaves -= days;
            return true;
        }

        const remaining = days - this.regularLeaves;
        if (remaining <= this.additionalRegularLeaves) {
            this.regularLeaves = 0;
            this.additionalRegularLeaves -= remaining;
            return true;
        }

        return false;
    }

    useParentalLeave(days: number): boolean {
        if (days > this.parentalLeave) {
            return false;
        }

        this.parentalLeave -= days;
        return true;
    }
}


