export interface HitokotoResponse {
    id: number;
    uuid: string;
    hitokoto: string;
    type: string;
    from: string;
    from_who: string | null;
    creator: string;
    creator_uid: number;
    reviewer: number;
    commit_from: string;
    created_at: string;
    length: number;
}

export const getHitokoto = async (): Promise<HitokotoResponse> => {
    try {
        const response = await fetch('https://v1.hitokoto.cn');
        if (!response.ok) {
            throw new Error('Failed to fetch hitokoto');
        }
        const data = await response.json();
        return data as HitokotoResponse;
    } catch (error) {
        console.error('获取一言失败:', error);
        return {} as HitokotoResponse;
    }
};