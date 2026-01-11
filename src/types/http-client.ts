interface HttpClient {
    post<T = any>(url: string, body: any): Promise<T>;
}

export default HttpClient;