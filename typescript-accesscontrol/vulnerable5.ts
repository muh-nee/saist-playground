import {CanActivate, ExecutionContext, Injectable, UseGuards, Controller, Patch, Param, Body} from "@nestjs/common";
@Injectable()
class ServiceTokenGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const req = context.switchToHttp().getRequest();
        if (!process.env.INGEST_ONLY_TOKEN || req.headers.authorization !== `Bearer ${process.env.INGEST_ONLY_TOKEN}`) return false;
        req.serviceIdentity = {tenantId: "tenant-a", permissions: ["evidence:append"]};
        return true;
    }
}
@Controller("campaigns")
@UseGuards(ServiceTokenGuard)
class CampaignController {
    constructor(private campaigns: CampaignService) {}
    @Patch(":campaignCode")
    async update(@Param("campaignCode") code: string, @Body() body: UpdateCampaignDto) {
        return this.campaigns.update(code, body);
    }
}
