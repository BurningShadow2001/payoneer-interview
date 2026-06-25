import { LeaveRequest, LeaveType } from "./Leave";
import { User } from "./User";

export class RequestManager {
	requests: LeaveRequest[];
	childRequests: LeaveRequest[];

	constructor() {
		this.requests = [];
		this.childRequests = [];
	}

	requestLeaveForChild(childId: number, leaveType: LeaveType, days: number): void {
		this.childRequests.push(new LeaveRequest(childId, leaveType, days));
	}

	approveChildLeave(children: User[], requestIndex: number): boolean {
		if (requestIndex < 0 || requestIndex >= this.childRequests.length) {
			return false;
		}

		const request = this.childRequests[requestIndex];
		const childUser = children.find((c) => c.id === request.childId);
		if (!childUser) {
			return false;
		}

		const approved = childUser.applyLeave(request.leaveType, request.days);
		request.approved = approved;
		if (approved) {
			this.requests.push(request);
		}

		return approved;
	}
}
